def send_template_email(to_email, subject, template_name, context):
    return {"queued": True, "to": to_email, "subject": subject, "template": template_name}
