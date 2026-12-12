"""Servidor WSGI. O modo público exige proxy TLS local configurado."""
import os
from wsgi import application
from django.conf import settings
from waitress import serve
opts=dict(host='127.0.0.1',port=int(os.getenv('PORT','8000')),threads=6,connection_limit=128,channel_timeout=40,max_request_body_size=131072,max_request_header_size=16384)
if not settings.LOCAL:
    opts.update(trusted_proxy='127.0.0.1',trusted_proxy_count=1,trusted_proxy_headers={'x-forwarded-proto','x-forwarded-for'})
if __name__=='__main__':
    print('investment.tec •',settings.ORIGIN,flush=True)
    serve(application,**opts)

