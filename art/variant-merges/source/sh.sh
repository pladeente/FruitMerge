#!/bin/bash
# sh.sh "id id id ..." args : in parallel, 5 at a time
ids=$1; shift; echo $ids | tr ' ' '\n' | X=${X:-var-merge.js} xargs -P 4 -I{} node sheet.js {} "$@" 2>&1 | grep -v "font\|turn.js\|left 0 $"
