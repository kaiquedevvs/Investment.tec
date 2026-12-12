# investment.tec · 1.0 local

## Instalação
Extraia o ZIP e execute Iniciar-Windows.cmd. Requer Python 3.12 e acesso ao PyPI na primeira execução. Abra http://127.0.0.1:8000/. Em Linux, crie um ambiente com python3.12 -m venv .venv, instale requirements.txt, execute python manage.py migrate e python serve.py. Use o Python do ambiente virtual em cada comando. O SQLite começa vazio de contas, com serviços, portfólio e documentos iniciais. A verificação e a recuperação de senha gravam mensagens em private/mail em modo local. Use endereços fictícios nos testes.

Execute python manage.py proprietario em um terminal privado, cadastre a chave no autenticador e confirme o código. Entre por /conta/login/, aceite os documentos e abra Administração. Configure os canais de atendimento no painel. Guarde as chaves locais de private fora de pastas sincronizadas ou públicas.

## Implantação
Foi escolhido Django 5.2.20, django-allauth 65.23.1, SQLite, Waitress e WhiteNoise. Use uma VPS Linux com Python 3.12, disco persistente, proxy reverso e HTTPS, inclusive na Hostinger se o plano permitir esse ambiente. Hospedagem estática ou plano restrito a PHP precisam de um backend separado. Os exemplos ficam em ops. Use um usuário de serviço sem privilégios, código em /srv/investment e dados em /srv/investment-data com permissões restritas. Preencha as variáveis de .env.example em /etc/investment/portal.env com acesso restrito. Gere SECRET_KEY com secrets.token_urlsafe(64) e MFA_KEY e BACKUP_KEY separadamente com cryptography.fernet.Fernet.generate_key(). Guarde cópias seguras das chaves. Use STAGE=production após a revisão legal. Execute migrações e python ops/build.py com o ambiente configurado. Ajuste e instale a unidade systemd e o exemplo Nginx. Aponte DNS A e AAAA, quando aplicável, para o host autorizado, emita certificado para o domínio e confirme renovação, redirecionamento e cabeçalhos. Após validar HTTPS, ative HSTS e confirme a política de subdomínios antes de habilitar inclusão ou preload.

Mantenha o backend em loopback. O proxy deve sobrescrever X-Forwarded-For e X-Forwarded-Proto. Instale proteção de borda, monitore disponibilidade e volume e confirme requisitos de registros e retenção. O limite em memória é por processo, então mantenha uma instância ou mova limitação e dados para armazenamento compartilhado ao escalar. Configure SMTP e autenticação do domínio remetente. Teste cadastro, recuperação, MFA e entrega real em homologação.

## Google e Apple
No Google Cloud, configure a tela de consentimento e crie um cliente OAuth do tipo Web. Cadastre https://SEU_DOMINIO/conta/google/login/callback/ e configure GOOGLE_ID e GOOGLE_SECRET. O fluxo usa código de autorização, state e PKCE. [Documentação Google](https://developers.google.com/identity/openid-connect/openid-connect)

No Apple Developer, habilite Sign in with Apple no App ID principal, associe um Services ID, verifique o domínio e cadastre https://SEU_DOMINIO/conta/apple/login/callback/. Configure APPLE_ID com o Services ID, APPLE_TEAM com o Team ID, APPLE_KEY com o Key ID e APPLE_PEM com o caminho privado para a chave .p8. Configure o relay da Apple se enviar e-mail a endereços privados. O programa custa US$ 99 por ano segundo a Apple, sujeito a moeda e condições locais. [Configuração web](https://developer.apple.com/help/account/capabilities/configure-sign-in-with-apple-for-the-web) · [Associação](https://developer.apple.com/help/account/membership/program-enrollment/)

Reinicie o processo e teste autorização, cancelamento, retorno e reentrada com contas autorizadas. As integrações ficam desativadas sem configuração. Os fluxos externos e a verificação de nonce específica por provedor ainda exigem validação em homologação.

## Operação e testes
Use python manage.py test e python ops/build.py. Para os ensaios no Edge, instale Playwright em um ambiente Node separado, inicie python ops/lab.py e execute ops/browser.cjs, ops/conta.cjs e ops/demos.cjs com Node. Consulte RELATORIO.md e PORTFOLIOS.md.

Agende python ops/backup.py backup DIRETORIO e copie o arquivo cifrado para outro local com acesso restrito. Guarde a chave fora dos backups. Restaure com python ops/backup.py restore ARQUIVO --dest BANCO_NOVO, confirme a integridade e teste a cópia em homologação. Para recuperação real, interrompa o serviço e preserve a base atual antes da troca. Faça rotação e descarte conforme política aprovada. Use ops/monitor.py em host independente, com SMTP e ALERT_TO, e ops/tasks.cron.example como ponto de partida.

