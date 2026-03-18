from fastapi import APIRouter
from app.schemas.chatbot import ChatRequest, ChatResponse
import re

router = APIRouter(prefix="/api/chatbot", tags=["Chatbot"])

SAKATA_KNOWLEDGE = {
    "about": (
        "Sakata Seed Southern Africa is a global leader in producing top-quality vegetable and flower seeds. "
        "Originally founded as MayFord Seeds in 1931, it became part of Sakata Seed Corporation of Yokohama, Japan in 1999. "
        "Today, Sakata specializes in over 27 crops with more than 200 varieties, providing expert support to farmers "
        "across Southern and Eastern Africa."
    ),
    "vegetables": (
        "Sakata offers a wide range of commercial vegetable seeds including: Beans, Beetroot, Broccoli, Cabbage, "
        "Carrot, Cauliflower, Chinese Cabbage, Cucumber, Eggplant, Hot Pepper, Lettuce, Okra, Onion, Pak Choi, "
        "Pumpkin, Radish, Spinach, Squash Butternut, Squash Other, Sweetcorn, Sweet Melon, Sweet Pepper, "
        "Swiss Chard, Rootstock, Tomato, Turnip, and Watermelon."
    ),
    "flowers": (
        "Sakata provides professional flower seeds in several categories: Cut Flowers, Pot Plants, "
        "Bedding Plants, and Cuttings. Our flower catalogue features varieties suitable for commercial growers "
        "and professional landscapers."
    ),
    "contact": (
        "You can contact Sakata Seed Head Office at Teesdale Estate, Lanseria. "
        "Tel: 011 548-2800, Email: info.saf@sakata.eu. "
        "We also have regional offices in Western Cape (Somerset West), Limpopo, Mpumalanga, and more. "
        "Visit our Contact Us page for distributor maps and regional contacts."
    ),
    "history": (
        "Sakata's history spans over 90 years: Started as C. May & Co. in 1931, became MayFord Seeds, "
        "partnered with Sakata in the 1960s, introduced sealed seed packets in 1973, was acquired by "
        "Sakata Seed Corporation in 1999, and officially became Sakata Seed Southern Africa in 2008."
    ),
    "quality": (
        "Sakata is certified according to the ISO 9001 Quality Management System. In June 2024, "
        "our seed quality laboratory received ISTA (International Seed Testing Association) accreditation, "
        "confirming international seed testing standards compliance."
    ),
    "growing": (
        "Sakata provides expert growing information and support for farmers. Our dedicated technical team "
        "offers advice on variety selection, planting windows, disease resistance, and yield optimization. "
        "Check our Growing Info section for detailed articles and guides."
    ),
    "careers": (
        "Sakata Seed Southern Africa offers career opportunities across various departments including "
        "research & development, sales, marketing, production, and quality control. "
        "Visit our Careers page for current openings."
    ),
    "distributors": (
        "Sakata has a network of distributors across Southern and Eastern Africa. Our vegetable seed distributors "
        "include McDonald Seeds in Pietermaritzburg and various regional offices. Our flower seed distributors "
        "include Ball Straathof, Interseeds, and Floriseeds. Contact us to find your nearest distributor."
    ),
}

KEYWORD_MAP = {
    "about": ["about", "company", "who", "sakata", "history", "founded", "origin"],
    "vegetables": ["vegetable", "veg", "tomato", "cabbage", "carrot", "pepper", "onion", "lettuce", "squash", "butternut", "cucumber", "broccoli", "spinach", "beans", "beetroot", "watermelon", "pumpkin", "corn", "melon", "eggplant", "okra", "radish", "turnip", "seed"],
    "flowers": ["flower", "floral", "cut flower", "bedding", "pot plant", "cuttings", "zinnia", "petunia"],
    "contact": ["contact", "phone", "email", "address", "office", "reach", "call", "location"],
    "history": ["history", "1931", "mayford", "timeline", "started", "founded", "old"],
    "quality": ["quality", "iso", "ista", "certified", "standard", "lab", "testing", "accreditation"],
    "growing": ["grow", "growing", "plant", "planting", "farming", "farmer", "guide", "tip", "advice", "cultivation"],
    "careers": ["career", "job", "work", "employment", "hiring", "vacancy", "position", "recruit"],
    "distributors": ["distributor", "dealer", "supplier", "buy", "purchase", "store", "shop", "where to buy", "find"],
}

GREETINGS = ["hello", "hi", "hey", "good morning", "good afternoon", "good evening", "greetings"]
THANKS = ["thank", "thanks", "thank you", "appreciate"]


def get_response(message: str) -> ChatResponse:
    msg_lower = message.lower().strip()

    if any(g in msg_lower for g in GREETINGS):
        return ChatResponse(
            reply=(
                "Hello! Welcome to Sakata Seed Southern Africa. I'm here to help you with information about "
                "our vegetable seeds, flower seeds, growing tips, and more. How can I assist you today?"
            ),
            suggestions=[
                "Tell me about Sakata",
                "What vegetables do you offer?",
                "How can I contact you?",
                "Do you have flower seeds?",
            ],
        )

    if any(t in msg_lower for t in THANKS):
        return ChatResponse(
            reply="You're welcome! If you have any more questions about Sakata seeds or services, feel free to ask.",
            suggestions=["Tell me about your vegetables", "How to contact Sakata?"],
        )

    best_match = None
    best_score = 0
    for category, keywords in KEYWORD_MAP.items():
        score = sum(1 for kw in keywords if kw in msg_lower)
        if score > best_score:
            best_score = score
            best_match = category

    if best_match and best_score > 0:
        return ChatResponse(
            reply=SAKATA_KNOWLEDGE[best_match],
            suggestions=_get_suggestions(best_match),
        )

    return ChatResponse(
        reply=(
            "Thank you for your question! I'm the Sakata virtual assistant. I can help you with information about "
            "our vegetable seeds, flower seeds, growing tips, company history, quality standards, careers, "
            "and how to find distributors. Could you please rephrase your question or choose from the suggestions below?"
        ),
        suggestions=[
            "Tell me about Sakata",
            "What vegetable seeds do you offer?",
            "Flower seed information",
            "How to contact Sakata?",
            "Growing tips and guides",
        ],
    )


def _get_suggestions(current: str) -> list:
    suggestions_map = {
        "about": ["What vegetables do you offer?", "Tell me about Sakata's history", "Quality certifications"],
        "vegetables": ["Do you have flower seeds?", "Growing tips", "Find a distributor"],
        "flowers": ["What vegetables do you offer?", "Find a distributor", "Contact Sakata"],
        "contact": ["Tell me about Sakata", "Find a distributor", "Career opportunities"],
        "history": ["Quality certifications", "What crops does Sakata grow?", "Contact information"],
        "quality": ["About Sakata", "Growing information", "Find a distributor"],
        "growing": ["Vegetable seeds available", "Contact for expert advice", "About Sakata"],
        "careers": ["About Sakata", "Contact information", "Quality certifications"],
        "distributors": ["Contact Sakata directly", "Vegetable seeds available", "Flower seeds available"],
    }
    return suggestions_map.get(current, ["Tell me about Sakata", "Contact information"])


@router.post("/", response_model=ChatResponse)
async def chat(request: ChatRequest):
    return get_response(request.message)
