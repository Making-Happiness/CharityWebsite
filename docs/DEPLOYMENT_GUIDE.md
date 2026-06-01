# Deployment Guide

Set production secrets through environment variables only. Run the API with Gunicorn behind Nginx, Redis for background jobs, PostgreSQL for persistent data, and the Vite build as static assets.
