from app.utils.currency_utils import normalize_to_usd_cents

def test_currency_normalization():
    assert normalize_to_usd_cents(10000, "USD") == 10000
