import os
import glob

def replace_in_files(directory, search, replace):
    for filepath in glob.iglob(directory + '/**/*.tsx', recursive=True):
        with open(filepath, 'r', encoding='utf-8') as file:
            content = file.read()
        
        if search in content:
            content = content.replace(search, replace)
            with open(filepath, 'w', encoding='utf-8') as file:
                file.write(content)
            print(f"Updated {filepath}")

replace_in_files('c:/Users/Lenovo/OneDrive/Desktop/Optimum detaielrsz2/src', 'font-serif', 'font-display')
