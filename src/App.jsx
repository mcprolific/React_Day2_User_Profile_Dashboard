import React from "react";
import ProfileCard from "./components/ProfileCard";
import ProfileHeader from "./components/ProfileHeader";
import ProfileStats from "./components/ProfileStats";
import SkillBadge from "./components/SkillBadge";

import avatar1 from './assets/mcp.jpg';

const App = () => {
  return (
    <div className="app-container">
      <h1>User Profile Dashboard</h1>

      <ProfileCard>
        <ProfileHeader
          name="Saka Idris Ajayi"
          title="Senior Developer at Paystack"
          avatar={avatar1}
        />

        <ProfileStats projects={45} followers="1.2K" following={300} />

        <div className="skills-section">
          <h3>Skills:</h3>
          <div className="skills-list">
            <SkillBadge skill="React" level="Expert" />
            <SkillBadge skill="JavaScript" level="Expert" />
            <SkillBadge skill="CSS" level="Intermediate" />
            <SkillBadge skill="PHPScript" level="Expert" />
            <SkillBadge skill="UI/UX Design" level="Beginner" />
            <SkillBadge skill="Node.js" level="Intermediate" />

          </div>
        </div>
      </ProfileCard>
    </div>
  );
};

export default App;
