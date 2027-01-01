---
description: "Answers to the questions I get asked the most"
title: FAQ
draft: false
homepage: false
menu:
  main:
    parent: Docs
    weight: 200
---

## The location, ASN or organisation for my IP is wrong, can you fix it?

I can't, sorry. All of the data comes from MaxMind's GeoLite databases, so it needs to be fixed there. You can [submit a correction or geofeed to MaxMind](https://www.maxmind.com/en/geoip-data-correction-request).

## MaxMind has accepted my correction, when will GeoJS show it?

GeoJS checks for new data once a day, so it will show up after MaxMind's next release. They [release](https://support.maxmind.com/knowledge-base/articles/download-and-update-maxmind-databases) location data on Tuesdays and Fridays, and ASN data on weekdays.

## Is GeoJS free? Can I use it commercially?

Yes to both. You don't need an account, an API key or permission, just stick to the [Terms of Service](/tos/).

## Is there a rate limit?

No, there are [no rate limits](/docs/general/#rate-limits) at the moment. The [Terms of Service](/tos/) do let me block abusive or excessive use.

## Do I need to credit GeoJS? Can I store the results?

You don't need to credit GeoJS, though a mention is always welcome. You can store the results too.

The data itself is covered by [MaxMind's GeoLite licence](https://www.maxmind.com/en/geolite/eula), which has its own rules on attribution and on keeping old data. Check it if you plan to store or republish the data.

## Why is the ASN 64512?

`64512` with the organisation `Unknown` means there's no ASN data for that IP. It doesn't mean the IP belongs to AS64512.

## Why is the city missing, or the location in the middle of nowhere?

MaxMind doesn't know the city for every IP, for example anycast IPs like `8.8.8.8`. When only the country is known, the coordinates are a default point for that country, such as `37.751, -97.822` for the United States. Check `accuracy`, which is the radius in kilometres the IP is likely to be within.

## How do I get an IPv4 address when I'm on IPv6?

Use https://ipv4.geojs.io/ instead of `get.geojs.io`. There's also https://ipv6.geojs.io/ for IPv6 only.
