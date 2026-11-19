FROM alpine:3
WORKDIR /catalog
ENV CATALOG_FILE="example.json"
COPY example.json .
CMD ["sh", "-c", "cat \"$CATALOG_FILE\""]
