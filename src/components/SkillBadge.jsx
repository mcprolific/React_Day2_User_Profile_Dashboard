import React from "react";
import "./ProfileDashboard.css";

const SkillBadge = ({ skill, level }) => {
    const getColor = () => {
        switch (level.toLowerCase()) {
            case "beginner":
                return "#808080"; // Gray
            case "intermediate":
                return "#1E90FF"; // Blue
            case "expert":
                return "#00A36C"; // Green
            default:
                return "#555";
        }
    };

    return (
        <span className="skill-badge" style={{ backgroundColor: getColor() }}>
            {skill} - {level}
        </span>
    );
};

export default SkillBadge;
