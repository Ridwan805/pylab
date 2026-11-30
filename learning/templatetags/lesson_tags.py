import bleach
import markdown

from django import template
from django.utils.safestring import mark_safe

register = template.Library()

ALLOWED_TAGS = set(bleach.sanitizer.ALLOWED_TAGS) | {
    "p", "h1", "h2", "h3", "h4",
    "pre", "code", "hr", "br",
}

ALLOWED_ATTRIBUTES = {
    **bleach.sanitizer.ALLOWED_ATTRIBUTES,
    "code": ["class"],
}


@register.filter(name="lesson_markdown")
def lesson_markdown(value):
    html = markdown.markdown(
        value or "",
        extensions=["fenced_code", "tables"],
    )

    clean_html = bleach.clean(
        html,
        tags=ALLOWED_TAGS,
        attributes=ALLOWED_ATTRIBUTES,
        strip=True,
    )

    return mark_safe(clean_html)