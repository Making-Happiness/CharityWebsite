RATES_TO_USD = {"USD": 1.0, "PHP": 0.017, "EUR": 1.08, "GBP": 1.27}

def normalize_to_usd_cents(amount_cents, currency):
    return int(amount_cents * RATES_TO_USD.get(currency.upper(), 1.0))
