import os
import glob
import re

def replace_in_files(directory):
    for filepath in glob.iglob(directory + '/**/*.tsx', recursive=True):
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        original_content = content
        
        # Replace background, border, text, and gradient classes
        # e.g. bg-[#0b0b0c] -> bg-obsidian
        # e.g. from-[#0b0b0c] -> from-obsidian
        # e.g. via-[#0b0b0c]/40 -> via-obsidian/40
        
        content = re.sub(r'bg-\[#0[bB]0[bB]0[cC]\]', 'bg-obsidian', content)
        content = re.sub(r'border-\[#0[bB]0[bB]0[cC]\]', 'border-obsidian', content)
        content = re.sub(r'text-\[#0[bB]0[bB]0[cC]\]', 'text-obsidian', content)
        content = re.sub(r'from-\[#0[bB]0[bB]0[cC]\]', 'from-obsidian', content)
        content = re.sub(r'via-\[#0[bB]0[bB]0[cC]\]', 'via-obsidian', content)
        content = re.sub(r'to-\[#0[bB]0[bB]0[cC]\]', 'to-obsidian', content)
        
        if original_content != content:
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(content)
            print(f"Updated {filepath}")

replace_in_files('c:/Users/Lenovo/OneDrive/Desktop/Optimum detaielrsz2/src')
