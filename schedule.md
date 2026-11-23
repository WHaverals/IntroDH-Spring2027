---
layout: page
title: Schedule
description: Listing of course modules and topics
nav_order: 3
---

# Schedule

{: .note}
> This schedule is your go-to resource for the most up-to-date syllabus, reading materials, and assignments. Updates may occur; you'll be notified of any important changes.
>
> <ul>
>  <li><span class="label label-blue">Discussion</span>: Sessions that combine lecturing with discussion of the assigned materials.</li>
>  <li><span class="label label-red">Lab</span>: Hands-on sessions applying concepts in a practical setting.</li>
>  <li><span class="label label-green">Present</span>: Sessions where students present their projects or research.</li>
> </ul>

{% for module in site.modules %}
  {{ module }}
  {% if module.title contains "Week 6" %}
> 🌱 **Spring Recess** 🌱
>
> Enjoy a well-deserved break!
{: .notice--fall-recess }
  {% endif %}
{% endfor %}
