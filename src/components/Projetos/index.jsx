import styled from "styled-components";
import BoxProjetos from "./BoxProjetos";
import { FaCss3, FaBrain } from "react-icons/fa";
import { FaDatabase } from "react-icons/fa6";
import { useTranslation } from "react-i18next";
import { Element } from "react-scroll";
import TituloSubtitulo from "../TituloSubtitulo_temp";

const DivGaleriaProjetos = styled.div`
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    gap: 40px;
    margin-top: 40px;
    margin-bottom: 100px;
`;

const Projetos = () => {
    const { t } = useTranslation();

    const arrayProjetos = [
        {
            icone: <FaBrain size={50} color="aqua" />,
            nomeCategoria: "SaaS / Full-Stack",
            titulo: "HarmonPsi",
            img: "/imagesProjetos/harmonPsi.png",
            link: "https://saaspsicologos.vercel.app/",
            descricao: t("Projetos.descricaoHarmonPsi"),
        },
        {
            icone: <FaCss3 size={50} color="aqua" />,
            nomeCategoria: "Front-End",
            titulo: "Portfólio",
            img: "/imagesProjetos/PortfolioImg.png",
            video: "/videos/portfolio.mp4",
            link: "https://github.com/Maicon-Tomasi/Portfolio",
            descricao: t("Projetos.descricaoPortfolio"),
        },
        {
            icone: <FaCss3 size={50} color="aqua" />,
            nomeCategoria: "Front-End",
            titulo: "Alura Devs",
            img: "/imagesProjetos/AluraDevs.png",
            video: "/videos/desafioAlura.mp4",
            link: "https://github.com/Maicon-Tomasi/DesafiosAlura/tree/main/challenge1",
            descricao: t("Projetos.descricaoDesafioAlura"),
        },
        {
            icone: <FaCss3 size={50} color="aqua" />,
            nomeCategoria: "Front-End",
            titulo: "Site Psicóloga",
            img: "/imagesProjetos/capaProjetoSite.png",
            video: "/videos/VideoSiteMaeDesktop.mp4",
            descricao: t("Projetos.descricaoSistePsicologa"),
        },
        {
            icone: <FaDatabase size={50} color="aqua" />,
            nomeCategoria: "Full-Stack",
            titulo: "Sistema de Agendamentos",
            img: "/imagesProjetos/capaSistemaAgeAgendamento.png",
            video: "/videos/VideoSistemaAgendamentos.mp4",
            descricao: t("Projetos.descricaoSistemaPsicologa"),
        }
    ];

    return (
        <Element name="projetos">
            <TituloSubtitulo titulo={t("Projetos.titulo")} subtitulo={t("Projetos.subtitulo")} />

            <DivGaleriaProjetos>
                {arrayProjetos.map((projeto) => (
                    <BoxProjetos
                        key={projeto.titulo}
                        icone={projeto.icone}
                        nomeCategoria={projeto.nomeCategoria}
                        titulo={projeto.titulo}
                        img={projeto.img}
                        descricao={projeto.descricao}
                        video={projeto.video}
                        link={projeto.link}
                    />
                ))}
            </DivGaleriaProjetos>
        </Element>
    );
};

export default Projetos;
