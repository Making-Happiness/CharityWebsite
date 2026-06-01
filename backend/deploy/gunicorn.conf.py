bind = "0.0.0.0:8000"
workers = 3
timeout = 60
wsgi_app = "config.wsgi:application"
accesslog = "logs/app.log"
errorlog = "logs/errors.log"
