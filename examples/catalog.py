def available(products: list[dict]) -> list[dict]:
    """Filter products by stock."""
    return [product for product in products if product["stock"] > 0]
