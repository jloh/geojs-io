---
title: Contact
draft: false
homepage: false
no_content: true
menu:
  main:
    title: Contact
    weight: 250
---

I can be contacted at `contact @ geojs . io`, through the [public Gitter room](https://gitter.im/jloh/geojs) or using the contact form! Questions about rate limits, commercial use or storing results are answered in the [FAQ](/docs/faq/).

<div class="tags has-addons pt-1">
  <a href="https://gitter.im/jloh/geojs" title="Chat on the GeoJS Gitter room" class="tags has-addons">
    <span class="tag is-dark">chat</span>
    <span class="tag is-primary">on gitter</span>
  </a>
</div>

{{< message title="Wrong location, ASN or organisation?" type="warning" >}}
GeoJS can't correct this data, it comes from MaxMind's GeoLite databases. Please [submit a correction or geofeed to MaxMind](https://www.maxmind.com/en/geoip-data-correction-request) instead. GeoJS checks for new data daily, and MaxMind releases location updates on Tuesdays and Fridays.
{{< /message >}}

<form class="pb-2" name="contact" action="/contact/thanks/" data-netlify-recaptcha="true" data-netlify="true">
  <div class="field">
    <label class="label" for="name">Name</label>
    <div class="control">
      <input type="text" class="input" id="name" placeholder="Name" name="Name" required>
    </div>
  </div>
  <div class="field">
    <label class="label" for="email">Email address</label>
    <div class="control">
      <input type="email" class="input" id="email" placeholder="Email" name="Email" required>
    </div>
  </div>
  <div class="field">
    <label class="label" for="message">Message</label>
    <div class="control">
      <textarea class="textarea" rows="3" name="Message" id="message" placeholder="Message"></textarea>
    </div>
  </div>
  <div class="field">
    <div netlify-recaptcha></div>
  </div>
  <div class="field">
    <div class="field-label">
      <!-- Left empty for spacing -->
    </div>
    <div class="field-body">
      <div class="field">
        <div class="control">
          <button class="button is-primary">
            Send message
          </button>
        </div>
      </div>
    </div>
  </div>
</form>
