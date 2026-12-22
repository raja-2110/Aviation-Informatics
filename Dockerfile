FROM nginxinc/nginx-unprivileged:stable-alpine
COPY --chown=101:101 site.conf /etc/nginx/conf.d/default.conf
COPY --chown=101:101 *.html *.css model.js vision.js gallery.js photos.js /usr/share/nginx/html/
COPY --chown=101:101 css/ /usr/share/nginx/html/css/
COPY --chown=101:101 img/ /usr/share/nginx/html/img/
COPY --chown=101:101 lib/ /usr/share/nginx/html/lib/
COPY --chown=101:101 js/ /usr/share/nginx/html/js/
COPY --chown=101:101 mail/*.js /usr/share/nginx/html/mail/
