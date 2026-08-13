#!/bin/bash

# Script to verify which files need Japanese support updates
# This is for verification only

echo "Files that use isHindi from useLanguage:"
grep -l "const { .*isHindi.*} = useLanguage()" src/components/home/*.tsx src/components/layout/*.tsx src/pages/*.tsx 2>/dev/null | sort

echo ""
echo "Count of files needing update:"
grep -l "const { .*isHindi.*} = useLanguage()" src/components/home/*.tsx src/components/layout/*.tsx src/pages/*.tsx 2>/dev/null | wc -l
