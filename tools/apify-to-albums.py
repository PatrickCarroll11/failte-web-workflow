"""Group an Apify Facebook-posts JSON export into project albums.

Reads apify-export.json, clusters posts by keyword and date into albums,
and downloads their images into sites/[slug]/site/public/assets/projects/.
"""
