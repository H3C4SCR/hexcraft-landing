#!/usr/bin/env bash
# Envia o site para a HostGator por FTPS (FTP com criptografia).
# Uso: publicar.sh conferir | publicar
# Variáveis: FTP_SERVIDOR, FTP_USUARIO e LFTP_PASSWORD (segredos do GitHub).
set -euo pipefail

modo="${1:-conferir}"
: "${FTP_SERVIDOR:?falta o segredo FTP_SERVIDOR}" "${FTP_USUARIO:?falta o segredo FTP_USUARIO}" "${LFTP_PASSWORD:?falta o segredo FTP_SENHA}"

# Só estes arquivos vão para o servidor. Guias, scripts e .git ficam de fora.
pasta="$(mktemp -d)"
cp -r index.html manifesto.html vazante.html vazante-processo.html \
    .htaccess robots.txt sitemap.xml assets css js jogo "$pasta"/

case "$modo" in
    conferir) opcoes="--dry-run" ;;
    publicar) opcoes="" ;;
    *) echo "Modo desconhecido: $modo" >&2; exit 2 ;;
esac

# Sem criptografia ou com certificado inválido, a conexão é recusada.
# O "cls" para tudo se a pasta do servidor não for a do site.
# Nada é apagado no servidor: só entram arquivos novos ou trocados.
lftp <<COMANDOS
set cmd:fail-exit yes
set ftp:ssl-force yes
set ftp:ssl-protect-data yes
set ssl:verify-certificate yes
set ssl:check-hostname yes
${LFTP_CA:+set ssl:ca-file $LFTP_CA}
set net:max-retries 3
set net:timeout 30
open --env-password -u "$FTP_USUARIO" "$FTP_SERVIDOR"
cls -1 index.html manifesto.html
mirror --reverse --verbose --no-perms $opcoes "$pasta" .
COMANDOS
echo "Pronto: $modo"
