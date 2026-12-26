def get_offer(probability: float):
    if probability > 0.7:
        return {
            "offer": "30% discount for 3 months + 1-year contract upgrade",
            "reason": "This customer has a very high risk of churning. Contact them immediately to prevent cancellation.",
            "priority": "URGENT - Contact today"
        }
    elif probability > 0.4:
        return {
            "offer": "$10 voucher + extra internet package",
            "reason": "The customer may be considering leaving. A small incentive could help retain them.",
            "priority": "MEDIUM - Contact this week"
        }
    else:
        return {
            "offer": "Reminder + thank-you message",
            "reason": "This customer is loyal. A thank-you message is sufficient; no discount is needed.",
            "priority": "LOW - No action needed"
        }