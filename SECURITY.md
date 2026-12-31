# Security Policy

## Supported Versions

| Version | Supported |
| ------- | --------- |
| [Latest release](https://github.com/eyverode/fasti/releases/latest) | Yes |
| Anything older | No |

A copy you host does not update itself: get the [latest release](https://github.com/eyverode/fasti/releases/latest) and deploy it before you report.

## Reporting a Vulnerability

Please don't report security vulnerabilities through public GitHub issues or pull requests.

Instead, report them through GitHub's [private vulnerability reporting](https://github.com/eyverode/fasti/security/advisories/new). You can find out more about the process [here](https://docs.github.com/en/code-security/security-advisories/guidance-on-reporting-and-writing-information-about-vulnerabilities/privately-reporting-a-security-vulnerability).

Say where you found it, the steps to repeat it and what someone could get from it. **Test on your own copy:** `npm start` gives you one in a second. The public address is a real person's calendar.

You should get a reply within 7 days. If the vulnerability is accepted, a fix will be released and a security advisory published, crediting you unless you ask not to be. If it's declined, you'll be told why.

Please don't disclose the vulnerability publicly until a fix has been released.

## What counts

- Reading the name, email or note of a booking without its private link or the owner's key.
- Moving or cancelling somebody else's booking.
- Opening the panel, or changing its settings, without being the owner.
- Two bookings that end up on the same hour.
- Getting past the limit of bookings, or making the server slow or silent with a single request.
- Something a guest writes that runs as code in the panel, or in the calendar file.
- A website that is not on the list opening the calendar inside itself, or any website doing it with the panel.

## What doesn't

- **Anyone can book with an invented name or email.** There is no confirmation by email, on purpose; the README says so. The limit is 8 bookings an hour per connection.
- **The Firebase key in `publico/panel.js`.** It is public by design: it says which project it is and opens nothing. The server checks who signs in.
- **Whoever has a private link can use it.** The link is the key to that booking. The same goes for the owner's MCP address, which can be changed in the panel.
- **What an assistant does with what it reads.** Fasti returns plain data; a booking note is text written by a stranger, and your assistant should treat it that way.
- A computer or a Google account that is already under someone else's control.
