#!/usr/bin/env python3
"""Dual-stack HTTP server: listens on both IPv4 and IPv6."""
import socket
import sys
from functools import partial
from http.server import HTTPServer, SimpleHTTPRequestHandler


class DualStackServer(HTTPServer):
    address_family = socket.AF_INET6

    def server_bind(self):
        # Allow IPv4 connections on the IPv6 socket
        self.socket.setsockopt(socket.IPPROTO_IPV6, socket.IPV6_V6ONLY, 0)
        super().server_bind()


def main():
    port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
    directory = sys.argv[2] if len(sys.argv) > 2 else "."
    handler = partial(SimpleHTTPRequestHandler, directory=directory)
    server = DualStackServer(("::", port), handler)
    print(f"Serving on http://localhost:{port}  (IPv4 + IPv6)")
    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nShutting down.")
        server.shutdown()


if __name__ == "__main__":
    main()
