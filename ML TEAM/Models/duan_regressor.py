import numpy as np
import pandas as pd
from sklearn.base import BaseEstimator, RegressorMixin, TransformerMixin, clone


class DuanLog1pRegressor(BaseEstimator, RegressorMixin):
    """Fits an estimator on log1p(y) and applies train-only Duan smearing on back-transform.

    Corrects Jensen's inequality bias (expm1(E[log1p(y)|x]) < E[y|x]) so predictions
    estimate the conditional arithmetic mean rather than the conditional median/geometric mean.
    """

    def __init__(self, estimator, min_pred=0.0):
        self.estimator = estimator
        self.min_pred = min_pred

    def fit(self, X, y):
        y_arr = np.asarray(y, dtype=float)
        y_log = np.log1p(y_arr)
        self.estimator_ = clone(self.estimator)
        self.estimator_.fit(X, y_log)
        resid_log = y_log - self.estimator_.predict(X)
        self.smearing_ = float(np.mean(np.exp(np.clip(resid_log, -20.0, 20.0))))
        return self

    def predict(self, X):
        pred_log = np.clip(self.estimator_.predict(X), -20.0, 20.0)
        pred = np.exp(pred_log) * self.smearing_ - 1.0
        if self.min_pred is not None:
            pred = np.maximum(pred, self.min_pred)
        return pred


class CategoryCaster(BaseEstimator, TransformerMixin):
    """Leak-free categorical caster preserving native pandas 'category' dtype.

    Locks observed categories strictly on training folds; unseen categories map to NaN
    for native missing/category handling in HistGradientBoostingRegressor and XGBRegressor.
    """

    def __init__(self, cat_cols=None):
        self.cat_cols = cat_cols

    def fit(self, X, y=None):
        cols = list(self.cat_cols) if self.cat_cols is not None else []
        self.categories_ = {}
        for c in cols:
            if c in X.columns:
                self.categories_[c] = sorted(X[c].dropna().astype(str).unique().tolist())
        return self

    def transform(self, X):
        X_out = X.copy()
        for c, cats in self.categories_.items():
            if c in X_out.columns:
                X_out[c] = pd.Categorical(X_out[c].astype("string"), categories=cats)
        return X_out
