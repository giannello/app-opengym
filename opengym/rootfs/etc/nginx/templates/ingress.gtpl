server {
    listen {{ .interface }}:{{ .port }} default_server;

    include /etc/nginx/includes/server_params.conf;
    include /etc/nginx/includes/proxy_params.conf;

    root /usr/share/nginx/html;
    index index.html;

    location ^~ /api/ {
        allow   172.30.32.2;
        allow   127.0.0.1;
        allow   ::1;
        deny    all;

        client_max_body_size 48m;
        proxy_pass http://backend;
    }

    location / {
        allow   172.30.32.2;
        allow   127.0.0.1;
        allow   ::1;
        deny    all;

        try_files $uri $uri/ /index.html;
    }
}
