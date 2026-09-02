# Use nginx alpine as the base — lightweight and production-ready
FROM nginx:1.27-alpine

# Remove default nginx config and static assets
RUN rm -rf /etc/nginx/conf.d/default.conf \
    && rm -rf /usr/share/nginx/html/*

# Copy game source files into nginx web root
COPY snake/ /usr/share/nginx/html/

# Copy startup script that substitutes $PORT at runtime
COPY docker-entrypoint.sh /docker-entrypoint.sh
RUN chmod +x /docker-entrypoint.sh

# Copy nginx config template (uses $PORT placeholder)
COPY nginx.conf.template /etc/nginx/templates/default.conf.template

# Render assigns a dynamic PORT — default to 80 locally
ENV PORT=80

# Expose the port (informational; Render uses $PORT env var)
EXPOSE 80

# Use entrypoint script to substitute $PORT and start nginx
CMD ["/docker-entrypoint.sh"]
