from __future__ import annotations

import unittest

from fastapi.testclient import TestClient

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
        self.assertGreaterEqual(data["predicted_separation_yards"], 0.0)
        self.assertEqual(data["winning_track"], "trad_plus_context")

    def test_predict_with_missing_combine_fields(self) -> None:
        resp = self.client.post(
            "/predict",
            json={"cushion": 6.0, "route_ran": "GO"},
        )
        self.assertEqual(resp.status_code, 200)
        self.assertGreaterEqual(resp.json()["predicted_separation_yards"], 0.0)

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


if __name__ == "__main__":
    unittest.main()
