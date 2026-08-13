#!/usr/bin/env python3
"""
Script to update isHindi conditionals to support isJapanese across page files.
Pattern: isHindi ? valueHi : valueEn
Updates to: isJapanese ? valueJa : isHindi ? valueHi : valueEn
"""

import re
import sys

def update_file(filepath):
    """Update a single file with Japanese support."""
    try:
        with open(filepath, 'r', encoding='utf-8') as f:
            content = f.read()

        original_content = content
        changes_made = 0

        # Pattern 1: Simple ternary with property access
        # isHindi ? obj.propHi : obj.prop -> isJapanese ? obj.propJa : isHindi ? obj.propHi : obj.prop
        pattern1 = r'isHindi \? ([a-zA-Z0-9_.]+)Hi : ([a-zA-Z0-9_.]+)([^H])'
        replacement1 = r'isJapanese ? \1Ja : isHindi ? \1Hi : \2\3'
        content, count1 = re.subn(pattern1, replacement1, content)
        changes_made += count1

        # Pattern 2: String literals
        # isHindi ? 'hindi text' : 'english text'
        pattern2 = r"isHindi \? '([^']+)' : '([^']+)'"
        # This needs manual review for Japanese translations

        # Pattern 3: Template literals and complex expressions
        pattern3 = r'isHindi \? `([^`]+)` : `([^`]+)`'
        # This needs manual review for Japanese translations

        # Pattern 4: Variable references
        pattern4 = r'isHindi \? ([a-zA-Z0-9_]+) : ([a-zA-Z0-9_]+)(?!\.)'
        # Be careful with this one

        if content != original_content:
            with open(filepath, 'w', encoding='utf-8') as f:
                f.write(content)
            print(f"✅ Updated {filepath}: {changes_made} changes")
            return True
        else:
            print(f"ℹ️  No property-based conditionals found in {filepath}")
            return False

    except Exception as e:
        print(f"❌ Error updating {filepath}: {e}")
        return False

if __name__ == '__main__':
    files = [
        'src/pages/AboutPage.tsx',
        'src/pages/ContactPage.tsx',
        'src/pages/FleetPage.tsx',
        'src/pages/PackagesPage.tsx',
        'src/pages/PricingPage.tsx',
        'src/pages/ServicesPage.tsx',
    ]

    print("Updating page files with Japanese support...")
    print("=" * 60)

    success_count = 0
    for filepath in files:
        if update_file(filepath):
            success_count += 1

    print("=" * 60)
    print(f"Complete: {success_count}/{len(files)} files updated")
    print("\nNote: Manual review required for hardcoded string literals")
