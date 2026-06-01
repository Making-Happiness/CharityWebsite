from django_ratelimit.decorators import ratelimit

sensitive_rate_limit = ratelimit(key="ip", rate="20/m", block=True)
