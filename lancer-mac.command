#!/bin/bash
# Le Quai 57 : ouvre la page sur http://localhost:8057 (double-clic sur Mac)
cd "$(dirname "$0")"
(sleep 1; open "http://localhost:8057/") &
python3 -m http.server 8057
