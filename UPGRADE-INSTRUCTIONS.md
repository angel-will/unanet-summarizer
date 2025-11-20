# Upgrade Instructions for Unanet Summarizer Users

## Why Upgrade?

If you've been seeing this error in your browser console:
```
Content-Security-Policy: The page's settings blocked a script...
```

Or if the summarizer has stopped working, it's because Unanet's security policy has blocked the old bookmarklet.

**The new version fixes this completely!**

## Quick Upgrade (2 minutes)

### Step 1: Remove Old Bookmark
1. Find your current "Summarize Unanet" bookmark
2. Right-click and delete it

### Step 2: Add New Bookmark
1. Visit the [README.md](README.md) file
2. Find the "How to Get the Bookmarklet" section
3. Drag the **Summarize Unanet** link to your bookmarks bar

### Step 3: Test It
1. Open a Unanet timesheet
2. Click your new bookmark
3. You should see the summary appear without any errors!

## What's Different?

### Old Version (Broken)
- ❌ Loaded code from external servers
- ❌ Blocked by Content-Security-Policy
- ❌ Required network requests
- ❌ Could fail if servers were down

### New Version (Working)
- ✅ All code embedded in the bookmark
- ✅ No security policy issues
- ✅ Works offline (after initial page load)
- ✅ Faster and more reliable

## Troubleshooting

### "Nothing happens when I click the bookmark"
- Make sure you're on a Unanet timesheet page
- Check your browser console for any error messages
- Try refreshing the page and clicking again

### "I see a different error"
- Please report the issue on GitHub
- Include the browser console output
- Include which browser and version you're using

### "Can I keep my prior period amounts?"
- Yes! The new bookmarklet uses the same localStorage
- Your saved prior period amounts will carry over automatically

## Need Help?
- Check the [GitHub Issues](https://github.com/excellalabs/unanet-summarizer/issues)
- Ask in the `#unanet-summarizer` Slack channel
- Contact [Sean Killeen](https://SeanKilleen.com)
