# Publicar a [HEX]CRAFT na HostGator

A homepage é estática: HTML, CSS, JavaScript e SVG. Não há PHP, banco de dados ou formulário processado pelo site. O contato é feito pelo e-mail `contato@hexcraft.com.br`.

## Arquivos públicos

Envie para o document root do domínio, normalmente `public_html/`:

```text
index.html
manifesto.html
vazante.html
vazante-processo.html
.htaccess
robots.txt
sitemap.xml
assets/
css/
js/
jogo/
```

Não envie `.git/`, `server.log`, `setup-git.sh`, arquivos temporários ou antigos arquivos PHP do projeto.

## Publicar pelo GitHub, sem abrir o cPanel

O arquivo `.github/workflows/publicar.yml` envia o site por FTPS (FTP com criptografia). Ele só roda quando alguém com acesso ao repositório clica no botão. Não apaga nada no servidor e não envia guias nem scripts.

Preparação, uma vez só. A senha não deve passar por chat, e-mail nem arquivo do repositório:

1. No cPanel, em **Contas FTP**, crie uma conta só para isso, com senha longa gerada pelo próprio cPanel. No campo **Diretório**, coloque a pasta do site, normalmente `public_html`. O cPanel sugere uma subpasta com o nome da conta: apague essa parte.
2. No GitHub, em **Settings > Environments**, crie o ambiente `hostgator`. Marque **Required reviewers** com o seu usuário e, em **Deployment branches**, permita só a `main`.
3. Dentro desse ambiente, crie três segredos: `FTP_SERVIDOR` (o nome do servidor que aparece no cPanel, como `br00.hostgator.com.br`), `FTP_USUARIO` (o nome completo, com `@hexcraft.com.br`) e `FTP_SENHA`.
4. Guarde uma cópia do `.htaccess` que está no servidor. A HostGator pode ter colocado linhas próprias nele, e a publicação troca esse arquivo.
5. Ative a verificação em duas etapas no GitHub e na HostGator.

Para publicar: **Actions > Publicar site > Run workflow**. Rode primeiro em `conferir`, que testa o acesso sem enviar nada, e depois em `publicar`.

Se a senha vazar ou você desistir, apague a conta FTP no cPanel. O resto da hospedagem não é afetado.

## Estrutura esperada

```text
public_html/
├── index.html
├── manifesto.html
├── .htaccess
├── robots.txt
├── sitemap.xml
├── assets/
│   └── favicon.svg
├── css/
│   ├── base.css
│   ├── home.css
│   └── style.css
└── js/
    ├── main.js
    └── effects.js
```

`index.html` deve ficar diretamente dentro de `public_html`, não dentro de uma pasta extra.

## E-mail de contato

No cPanel, abra **Contas de e-mail** e crie:

```text
contato@hexcraft.com.br
```

Na homepage, o botão usa um link `mailto:`. Ao clicar, o navegador abre o cliente de e-mail do visitante. O site não recebe, armazena ou encaminha os dados da mensagem.

## Domínio e cPanel

O cPanel é o painel visual da hospedagem. Use **Gerenciador de Arquivos** para enviar os arquivos e **Domínios** para confirmar que `hexcraft.com.br` aponta para a pasta pública correta.

## HTTPS e DNS

1. Aponte o domínio para a hospedagem conforme os dados exibidos pela HostGator.
2. Aguarde o DNS resolver.
3. No cPanel, abra **SSL/TLS Status** e confirme o certificado de `hexcraft.com.br` e `www.hexcraft.com.br`.
4. O `.htaccess` redireciona HTTP para HTTPS.
5. Mantenha os registros MX intactos para não interromper o e-mail do domínio.

Depois de criar a conta de e-mail, teste o webmail e clique no endereço da seção **Abrir portal**.

## Segurança aplicada

- sem endpoint público de formulário;
- sem sessão, banco ou credenciais no site;
- contagem de visitas sem cookies, quando ligada em `js/medicao.js`;
- HTTPS obrigatório;
- HSTS após o SSL;
- listagem de diretórios desativada;
- `.git` e `private` bloqueados pelo Apache;
- headers contra MIME sniffing, framing e permissões excessivas.
