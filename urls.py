from django.urls import path,include
from core import views as v
from core.admin import panel
from django.views.generic import RedirectView
urlpatterns=[
 path('',v.page),path('favicon.ico',RedirectView.as_view(url='/static/icon.png',permanent=True)),path('conta/',include('allauth.urls')),path('cliente/',v.client),path('cliente/perfil/',v.account),path('cliente/excluir/',v.erase),
 path('administracao/',panel.urls),path('aceite/',v.accept),path('orcamento/',v.quote),path('preferencias/',v.preferences),
 path('sitemap.xml',v.sitemap),path('robots.txt',v.robots),path('health/',v.health)]
for k in ('projetos','solucoes'):
 urlpatterns.extend([path(k+'/',v.page,{'kind':k}),path(k+'/<slug:slug>/',v.page,{'kind':k})])
urlpatterns.append(path('<slug:slug>/',v.page))
handler404=v.error
handler500=v.fail
