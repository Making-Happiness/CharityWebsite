class SecurityHeadersMiddleware:
    def __init__(self, get_response):
        self.get_response = get_response

    def __call__(self, request):
        response = self.get_response(request)
        response["Content-Security-Policy"] = "default-src 'self'; frame-ancestors 'none'; object-src 'none'; base-uri 'self'"
        response["Permissions-Policy"] = "geolocation=(), microphone=(), camera=()"
        response["Referrer-Policy"] = "strict-origin-when-cross-origin"
        return response
