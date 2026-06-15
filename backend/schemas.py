"""
Shared Pydantic schemas.
"""
from typing import Optional, List, Dict
from pydantic import BaseModel, Field


class UserProfile(BaseModel):
    name:                  str           = Field()
    age:                   Optional[str] = None
    gender:                Optional[str] = None
    occupation:            Optional[str] = None
    education:             Optional[str] = None
    strengths:             List[str]     = Field(default_factory=list)
    work_style_preference: Optional[str] = None
    weekly_hours:          Optional[str] = None
    industries:            List[str]     = Field(default_factory=list)
    main_problem:          Optional[str] = None
    business_model:        List[str]     = Field(default_factory=list)
    experience_level:      List[str]     = Field(default_factory=list)
    business_idea:         Optional[str] = None
    capital:               Optional[str] = None
    income_target:         Optional[str] = None
    price:                 Optional[str] = None
    timeline:              Optional[str] = None
    risk_level:            Optional[str] = None
    location:              Optional[str] = None
    assets:                Optional[str] = None
    work_restrictions:     Optional[str] = None
    challenges:            List[str]     = Field(default_factory=list)
    extra_context:         Optional[str] = None
    strategy_focus:        Optional[str] = None
    language:              Optional[str] = "English"


class GenerateRequest(BaseModel):
    profile: UserProfile


class StrategyResponse(BaseModel):
    sections:               dict
    remaining_generations:  Optional[int] = None   # ← returned after generation


class PDFRequest(BaseModel):
    profile:  Optional[UserProfile] = None
    sections: Optional[Dict]        = None
