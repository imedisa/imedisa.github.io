<script setup lang="ts">
const siteUrl = useRuntimeConfig().public.siteUrl.replace(/\/$/, '')
const thanksUrl = `${siteUrl}/thanks`
</script>

<template>
  <section class="section contact" id="contact">
    <div class="shell contact-grid">
      <div class="contact__intro reveal">
        <p class="eyebrow"><span></span> Get in touch</p>
        <h2>Have a product problem worth <em>untangling?</em></h2>
        <p>Share a little about the project, role, or collaboration you have in mind. Your message will be delivered to my inbox.</p>
        <a class="contact__mail" href="mailto:medisayep@gmail.com">medisayep@gmail.com <AppIcon name="envelope" /></a>
      </div>

      <form class="contact-form reveal" action="https://formsubmit.co/medisayep@gmail.com" method="POST">
        <input type="hidden" name="_subject" value="New portfolio message">
        <input type="hidden" name="_template" value="table">
        <input type="hidden" name="_next" :value="thanksUrl">
        <input class="form-honey" type="text" name="_honey" tabindex="-1" autocomplete="off" aria-hidden="true">
        <div class="field-row">
          <label class="field"><span>Your name</span><input type="text" name="name" autocomplete="name" placeholder="Name" required></label>
          <label class="field"><span>Email address</span><input type="email" name="email" autocomplete="email" placeholder="you@company.com" required></label>
        </div>
        <label class="field">
          <span>What can I help with?</span>
          <select name="project_type">
            <option value="Product design">Product design</option>
            <option value="UI/UX review">UI/UX review</option>
            <option value="Visual identity">Visual identity</option>
            <option value="Design-to-code">Design-to-code</option>
            <option value="Other">Something else</option>
          </select>
        </label>
        <label class="field"><span>Your message</span><textarea name="message" rows="6" placeholder="Tell me about the context, goals, and timeline…" required></textarea></label>
        <button class="button button--primary" type="submit">Send message <AppIcon name="send" /></button>
        <p class="form-note">FormSubmit securely forwards this message by email. No account is required for visitors.</p>
      </form>
    </div>
  </section>
</template>
