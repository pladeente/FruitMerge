#!/bin/sh
# ids.sh <file without .py>: the icons it draws, with commas, for run.py
grep -o "^I('[a-z0-9_]*')" $1.py | sed "s/I('//;s/')//" | paste -sd,
