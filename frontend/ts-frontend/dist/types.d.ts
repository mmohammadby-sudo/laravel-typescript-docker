export interface Skill {
    id: number;
    name: string;
}
export interface Experience {
    id: number;
    title: string;
    company: string;
    period: string;
    description: string;
}
export interface Education {
    id: number;
    degree: string;
    institution: string;
    year: string;
}
export interface Interest {
    id: number;
    description: string;
}
export interface User {
    id: number;
    name: string;
    title: string;
    location: string;
    summary: string;
    skills: Skill[];
    experiences: Experience[];
    education: Education[];
    interests: Interest[];
}
//# sourceMappingURL=types.d.ts.map