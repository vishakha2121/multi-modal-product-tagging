class TaggingPipeline:
    def __init__(self, confidence_threshold: float = 0.5):
        self.threshold = confidence_threshold

    def process(self, raw_tags: list) -> list:
        # Remove duplicates while preserving order
        seen = set()
        unique_tags = []
        for tag in raw_tags:
            if tag not in seen:
                seen.add(tag)
                unique_tags.append(tag)
        # Limit to max 6 tags
        return unique_tags[:6]