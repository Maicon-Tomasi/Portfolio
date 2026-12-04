import styled from "styled-components";
import { useTranslation } from "react-i18next";
import BoxProgres from "../BarProgess";

const ContainerSkills = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: space-between;
    padding-bottom: 60px;

    h2 {
        padding: 0 50px;
    }

    @media (max-width: 500px) {
        padding: 0 0 60px 2%;

        h2 {
            padding: 0 0 60px 2%;
        }
    }
`;

const SKILLS = [
    { skill: "HTML", value: "100", delay: 2 },
    { skill: "CSS", value: "100", delay: 2 },
    { skill: "JavaScript", value: "100", delay: 4 },
    { skill: "TypeScript", value: "90", delay: 4 },
    { skill: "ReactJS", value: "100", delay: 6 },
    { skill: "Node.js", value: "85", delay: 6 },
    { skill: "C# / .NET", value: "95", delay: 8 },
    { skill: "jQuery", value: "75", delay: 8 },
    { skill: "PHP", value: "70", delay: 10 },
    { skill: "C", value: "60", delay: 10 },
    { skill: "PostgreSQL", value: "85", delay: 12 },
    { skill: "Oracle Database", value: "80", delay: 12 },
    { skill: "Kubernetes", value: "75", delay: 14 },
    { skill: "Docker", value: "75", delay: 14 },
    { skill: "Pipeline as Code", value: "80", delay: 16 },
    { skill: "Infrastructure as Code", value: "75", delay: 16 },
    { skill: "Git e GitHub", value: "95", delay: 18 },
    { skill: "Linux", value: "70", delay: 18 },
    { skill: "Scrum & Kanban", value: "90", delay: 20 },
    { skill: "Inglês", value: "70", delay: 20 }
];

const Habilidades = () => {
    const { t } = useTranslation();

    return (
        <>
            <h2 style={{ marginLeft: '50px', color: '#212529', fontSize: '30px', marginBottom: '-8px', fontWeight: '600' }}>
                {t("curriculo.MySkills")}
            </h2>
            <ContainerSkills>
                {SKILLS.map(({ skill, value, delay }) => (
                    <BoxProgres
                        key={skill}
                        delay={delay}
                        skill={skill}
                        porcentagem={`${value}%`}
                        value={value}
                    />
                ))}
            </ContainerSkills>
        </>
    );
};

export default Habilidades;
