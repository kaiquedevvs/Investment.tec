from pathlib import Path
import os,secrets
from dotenv import load_dotenv
BASE_DIR=Path(__file__).resolve().parent
load_dotenv(BASE_DIR/'.env')
env=os.getenv
LOCAL=env('STAGE','local')=='local'
DEBUG=False
PRIVATE=Path(env('PRIVATE_DIR',str(BASE_DIR/'private')))
PRIVATE.mkdir(mode=0o700,parents=True,exist_ok=True)
if LOCAL and not (PRIVATE/'key').exists(): (PRIVATE/'key').write_text(secrets.token_urlsafe(64))
SECRET_KEY=(PRIVATE/'key').read_text() if LOCAL else os.environ['SECRET_KEY']
HOST=env('DOMAIN','127.0.0.1:8000') if LOCAL else os.environ['DOMAIN']
ORIGIN=('http://' if LOCAL else 'https://')+HOST
ALLOWED_HOSTS=['localhost','127.0.0.1','testserver'] if LOCAL else [HOST]
if not LOCAL:
 if len(SECRET_KEY)<50 or env('LEGAL_APPROVED')!='yes': raise RuntimeError('Confira SECRET_KEY e a revisão jurídica.')
 SECURE_PROXY_SSL_HEADER=('HTTP_X_FORWARDED_PROTO','https')
 SECURE_SSL_REDIRECT=True
 SECURE_HSTS_INCLUDE_SUBDOMAINS=env('HSTS_SUBDOMAINS')=='yes'
 SECURE_HSTS_PRELOAD=env('HSTS_PRELOAD')=='yes'
 SECURE_HSTS_SECONDS=int(env('HSTS_SECONDS','0'))
SESSION_COOKIE_SECURE=CSRF_COOKIE_SECURE=not LOCAL
SESSION_COOKIE_HTTPONLY=CSRF_COOKIE_HTTPONLY=True
SESSION_COOKIE_AGE=3600*8
SESSION_SAVE_EVERY_REQUEST=False
ACCOUNT_LOGIN_ON_EMAIL_CONFIRMATION=False
ACCOUNT_LOGIN_ON_PASSWORD_RESET=False
SESSION_COOKIE_SAMESITE='Lax'
SECURE_REFERRER_POLICY='same-origin'
DATA_UPLOAD_MAX_MEMORY_SIZE=131072
DATA_UPLOAD_MAX_NUMBER_FIELDS=100
INSTALLED_APPS=['django.contrib.'+x for x in ['admin','auth','contenttypes','sessions','messages','staticfiles','humanize']]+['allauth','allauth.account','allauth.socialaccount','allauth.socialaccount.providers.google','allauth.socialaccount.providers.apple','allauth.mfa','allauth.usersessions','core']
MIDDLEWARE=['django.middleware.security.SecurityMiddleware','core.middleware.Headers','django.middleware.clickjacking.XFrameOptionsMiddleware','whitenoise.middleware.WhiteNoiseMiddleware','django.contrib.sessions.middleware.SessionMiddleware','django.middleware.common.CommonMiddleware','django.middleware.csrf.CsrfViewMiddleware','django.contrib.auth.middleware.AuthenticationMiddleware','django.contrib.messages.middleware.MessageMiddleware','allauth.account.middleware.AccountMiddleware','allauth.usersessions.middleware.UserSessionsMiddleware','core.middleware.Gate']
ROOT_URLCONF='urls'
TEMPLATES=[dict(BACKEND='django.template.backends.django.DjangoTemplates',DIRS=[BASE_DIR/'templates'],APP_DIRS=True,OPTIONS={'context_processors':['django.template.context_processors.request','django.contrib.auth.context_processors.auth','django.contrib.messages.context_processors.messages','core.views.context']})]
DATABASES={'default':{'ENGINE':'django.db.backends.sqlite3','NAME':PRIVATE/'db.sqlite3','OPTIONS':{'timeout':15,'transaction_mode':'IMMEDIATE'}}}
DEFAULT_AUTO_FIELD='django.db.models.BigAutoField'
LANGUAGE_CODE='pt-br'
TIME_ZONE='America/Sao_Paulo'
USE_TZ=True
STATIC_URL='/static/'
STATIC_ROOT=BASE_DIR/'build'
STATICFILES_DIRS=[BASE_DIR/'static']
WHITENOISE_USE_FINDERS=LOCAL
WHITENOISE_AUTOREFRESH=LOCAL
STORAGES={'default':{'BACKEND':'django.core.files.storage.FileSystemStorage'},'staticfiles':{'BACKEND':'whitenoise.storage.CompressedStaticFilesStorage'}}
AUTHENTICATION_BACKENDS=['allauth.account.auth_backends.AuthenticationBackend']
AUTH_PASSWORD_VALIDATORS=[{'NAME':'django.contrib.auth.password_validation.'+n, 'OPTIONS':opts} for n,opts in [('MinimumLengthValidator',{'min_length':12}),('UserAttributeSimilarityValidator',{}),('CommonPasswordValidator',{}),('NumericPasswordValidator',{})]]
ACCOUNT_LOGIN_METHODS={'email'}
ACCOUNT_SIGNUP_FIELDS=['email*','password1*','password2*']
ACCOUNT_EMAIL_VERIFICATION='mandatory'
ACCOUNT_PREVENT_ENUMERATION=True
ACCOUNT_SESSION_REMEMBER=False
ACCOUNT_DEFAULT_HTTP_PROTOCOL='http' if LOCAL else 'https'
ACCOUNT_LOGOUT_REDIRECT_URL='/'
LOGIN_URL='/conta/login/'
LOGIN_REDIRECT_URL='/cliente/'
USERSESSIONS_TRACK_ACTIVITY=True
from cryptography.fernet import Fernet
if LOCAL and not (PRIVATE/'mfa.key').exists():(PRIVATE/'mfa.key').write_bytes(Fernet.generate_key())
MFA_KEY=(PRIVATE/'mfa.key').read_bytes() if LOCAL else os.environ['MFA_KEY'].encode()
Fernet(MFA_KEY)
MFA_ADAPTER='core.adapters.SecureMFA'
MFA_SUPPORTED_TYPES=['totp']
MFA_TOTP_ISSUER='investment.tec'
SOCIALACCOUNT_STORE_TOKENS=False
SOCIALACCOUNT_PROVIDERS={}
if env('GOOGLE_ID') and env('GOOGLE_SECRET'):
 SOCIALACCOUNT_PROVIDERS['google']={'APP':{'client_id':env('GOOGLE_ID'),'secret':env('GOOGLE_SECRET')},'OAUTH_PKCE_ENABLED':True}
if all(env(k) for k in ['APPLE_ID','APPLE_TEAM','APPLE_KEY','APPLE_PEM']):
 SOCIALACCOUNT_PROVIDERS['apple']={'APP':{'client_id':env('APPLE_ID'),'secret':env('APPLE_KEY'),'key':env('APPLE_TEAM'),'settings':{'certificate_key':Path(env('APPLE_PEM')).read_text()}}}
EMAIL_BACKEND='django.core.mail.backends.filebased.EmailBackend' if LOCAL else 'django.core.mail.backends.smtp.EmailBackend'
EMAIL_FILE_PATH=PRIVATE/'mail'
DEFAULT_FROM_EMAIL='local@localhost' if LOCAL else os.environ['FROM_EMAIL']
EMAIL_HOST=env('SMTP_HOST','') if LOCAL else os.environ['SMTP_HOST']
EMAIL_HOST_USER=env('SMTP_USER','')
EMAIL_HOST_PASSWORD=env('SMTP_PASSWORD','')
EMAIL_PORT=int(env('SMTP_PORT','587'))
EMAIL_USE_TLS=True
EMAIL_TIMEOUT=10
SOCIALACCOUNT_EMAIL_AUTHENTICATION=False
ACCOUNT_RATE_LIMITS={'login_failed':'5/5m/key,20/10m/ip','signup':'8/h/ip','reset_password':'5/h/ip'}
ACCOUNT_EMAIL_SUBJECT_PREFIX='[investment.tec] '
ACCOUNT_ADAPTER='core.adapters.BrandAdapter'
WHITENOISE_ALLOW_ALL_ORIGINS=False
WHITENOISE_MAX_AGE=300
SECURE_CONTENT_TYPE_NOSNIFF=True
LOGGING={'version':1,'disable_existing_loggers':False,'handlers':{'null':{'class':'logging.NullHandler'}},'loggers':{'django.request':{'handlers':['null'],'propagate':False},'django.server':{'handlers':['null'],'propagate':False}}}

