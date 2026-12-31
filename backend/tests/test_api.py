from __future__ import annotations

import json
import tempfile
import unittest
from pathlib import Path
from unittest.mock import patch

from fastapi.testclient import TestClient

import app.main as main_module
from app.main import app


SAMPLE_PAYLOAD = {
    "combine_height": 73.0,
    "combine_weight": 205.0,
    "hand_size": 9.5,
    "arm_length": 32.0,
    "wing_span": 77.0,
    "ten_yd_split": 1.52,
    "forty": 4.44,
    "vertical": 36.5,
    "broad_jump": 124.0,
    "three_cone": 6.88,
    "short_shuttle": 4.18,
    "bench_reps": 14.0,
    "ngs_athleticism_score": 82.0,
    "ngs_college_production_score": 78.0,
    "ngs_final_score": 80.0,
    "cushion": 5.5,
    "route_ran": "SLANT",
}


class TestBackendAPI(unittest.TestCase):
    @classmethod
    def setUpClass(cls) -> None:
        cls._client_cm = TestClient(app)
        cls.client = cls._client_cm.__enter__()

    @classmethod
    def tearDownClass(cls) -> None:
        cls._client_cm.__exit__(None, None, None)

    def test_health(self) -> None:
        resp = self.client.get("/health")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["status"], "ok")
        self.assertTrue(data["model_loaded"])
        self.assertEqual(data["model_name"], "XGBoost (log1p Duan)")

    def test_metadata(self) -> None:
        resp = self.client.get("/metadata")
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["winning_track"], "trad_plus_context")
        self.assertIn("SLANT", data["route_categories"])
        self.assertEqual(len(data["input_cols"]), 24)

    def test_predict_single(self) -> None:
        resp = self.client.post("/predict", json=SAMPLE_PAYLOAD)
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["predicted_separation_yards"], 2.9335)
        self.assertEqual(data["winning_track"], "trad_plus_context")

    def test_predict_with_missing_combine_fields(self) -> None:
        resp = self.client.post(
            "/predict",
            json={"cushion": 6.0, "route_ran": "GO"},
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["predicted_separation_yards"], 2.3317)

    def test_predict_partial_hitch(self) -> None:
        resp = self.client.post(
            "/predict",
            json={
                "combine_height": 71.0,
                "combine_weight": 190.0,
                "forty": 4.38,
                "cushion": 7.5,
                "route_ran": "HITCH",
            },
        )
        self.assertEqual(resp.status_code, 200)
        self.assertEqual(resp.json()["predicted_separation_yards"], 3.0785)

    def test_predict_batch(self) -> None:
        resp = self.client.post(
            "/predict/batch",
            json={"items": [SAMPLE_PAYLOAD, {"cushion": 3.0, "route_ran": "OUT"}]},
        )
        self.assertEqual(resp.status_code, 200)
        data = resp.json()
        self.assertEqual(data["count"], 2)
        self.assertEqual(len(data["predictions"]), 2)

    def test_invalid_route_rejected(self) -> None:
        resp = self.client.post(
            "/predict",
            json={"cushion": 5.0, "route_ran": "INVALID_ROUTE"},
        )
        self.assertEqual(resp.status_code, 422)

    def test_insights_live_data(self) -> None:
        r1 = self.client.get("/insights/athletic-profile")
        r2 = self.client.get("/insights/routes")
        self.assertEqual(r1.status_code, 200)
        d1 = r1.json()
        self.assertEqual(d1["total_plays"], 37458)
        self.assertEqual(d1["unique_wrs"], 104)
        self.assertEqual(len(d1["features"]), 17)

        self.assertEqual(r2.status_code, 200)
        d2 = r2.json()
        self.assertEqual(d2["total_plays"], 37458)
        self.assertEqual(len(d2["routes"]), 12)
        self.assertEqual(d2["routes"][0]["route_ran"], "SCREEN")

    def test_players_list_and_search(self) -> None:
        r_all = self.client.get("/players")
        self.assertEqual(r_all.status_code, 200)
        d_all = r_all.json()
        self.assertEqual(d_all["count"], 104)
        first_name = d_all["players"][0]["display_name"]

        r_search = self.client.get("/players", params={"search": first_name[:4]})
        self.assertEqual(r_search.status_code, 200)
        self.assertGreaterEqual(r_search.json()["count"], 1)

    def test_insights_503_when_missing(self) -> None:
        with tempfile.TemporaryDirectory() as tmpdir:
            with patch.object(main_module, "INSIGHTS_DIR", Path(tmpdir)):
                r1 = self.client.get("/insights/athletic-profile")
                r2 = self.client.get("/insights/routes")
                self.assertEqual(r1.status_code, 503)
                self.assertEqual(r2.status_code, 503)


if __name__ == "__main__":
    unittest.main()
