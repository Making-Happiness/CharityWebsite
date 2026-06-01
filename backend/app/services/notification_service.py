def queue_notification(channel, recipient, message):
    return {"queued": True, "channel": channel, "recipient": recipient, "message": message}
