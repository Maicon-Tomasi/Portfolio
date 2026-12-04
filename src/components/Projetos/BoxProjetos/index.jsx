import { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import styled from "styled-components";

const DivBoxProjeto = styled.div`
     width: 100%;
     max-width: 450px;
     height: 450px;
     overflow: hidden;
     position: relative;
     box-shadow: 0px 3px 10px rgba(0, 0, 0, 0.5);

     img {
          width: 100%;
          height: 100%;
          object-fit: cover;
     }

     &:hover div {
          opacity: 1;
     }

     @media (max-width: 1400px) {
          max-width: 380px;
          height: 380px;
     }

     @media (max-width: 460px) {
          max-width: 300px;
          height: 300px;
     }
`;

const DivOverlayProjeto = styled.div`
     position: absolute;
     top: 0;
     left: 0;
     right: 0;
     bottom: 0;
     background-color: rgba(0, 0, 0, 0.8);
     display: flex;
     flex-direction: column;
     align-items: center;
     justify-content: center;
     opacity: 0;
     transition: opacity 0.5s ease;
     color: #fff;
     cursor: pointer;
     padding: 20px;
     text-align: center;
`;

const SpanNomeCategoria = styled.span`
     font-size: 36px;
     font-weight: 900;
     margin: 20px 0 10px;
`;

const SpanTituloProjeto = styled.span`
     font-size: 20px;
     font-weight: 600;
     color: aqua;
     margin-bottom: 8px;
`;

const FullscreenModal = styled.div`
     position: fixed;
     top: 0;
     left: 0;
     width: 100%;
     height: 100vh;
     background-color: rgba(0, 0, 0, 0.95);
     z-index: 9999;
     display: flex;
     align-items: center;
     justify-content: center;
     flex-direction: column;
     color: white;
     padding: 20px;
     overflow-y: auto;
     box-sizing: border-box;
`;

const ModalContent = styled.div`
     max-width: 800px;
     width: 100%;
     display: flex;
     flex-direction: column;
     align-items: center;
     gap: 24px;
`;

const MediaArea = styled.div`
     width: 100%;
     max-height: 420px;
     text-align: center;

     video, img {
          width: 100%;
          max-height: 420px;
          object-fit: contain;
          border-radius: 8px;
     }

     @media (max-width: 1000px) {
          max-width: 700px;
     }

     @media (max-width: 500px) {
          max-width: 100%;
     }
`;

const DescriptionArea = styled.div`
     width: 100%;
     padding: 20px;
     background-color: rgba(255, 255, 255, 0.1);
     border-radius: 8px;
     text-align: center;
     box-sizing: border-box;

     @media (max-width: 1000px) {
          padding: 14px;
     }
`;

const ProjectLinkButton = styled.a`
     display: inline-block;
     margin-top: 16px;
     padding: 10px 24px;
     background-color: aqua;
     color: #111418;
     font-weight: 700;
     text-decoration: none;
     border-radius: 6px;
     transition: opacity 0.2s ease;

     &:hover {
          opacity: 0.85;
     }
`;

const CloseButton = styled.button`
     position: absolute;
     top: 20px;
     right: 50px;
     background: transparent;
     border: none;
     color: #fff;
     font-size: 32px;
     font-weight: bold;
     cursor: pointer;
     z-index: 10000;
`;

const BoxProjetos = ({ icone, img, nomeCategoria, titulo, video, descricao, tecnologias, link }) => {
     const [openModal, setOpenModal] = useState(false);
     const { t } = useTranslation();

     useEffect(() => {
          if (!openModal) return;

          const handleKeyDown = (event) => {
               if (event.key === "Escape") {
                    setOpenModal(false);
               }
          };

          window.addEventListener("keydown", handleKeyDown);
          return () => window.removeEventListener("keydown", handleKeyDown);
     }, [openModal]);

     const handleModalClick = () => {
          setOpenModal((prev) => !prev);
     };

     return (
          <>
               <DivBoxProjeto>
                    <DivOverlayProjeto onClick={handleModalClick}>
                         {icone}
                         <SpanNomeCategoria>{nomeCategoria}</SpanNomeCategoria>
                         {titulo && <SpanTituloProjeto>{titulo}</SpanTituloProjeto>}
                         <span style={{ fontSize: '18px' }}>{t("Projetos.categoria")}</span>
                    </DivOverlayProjeto>
                    <img src={img} alt={titulo || nomeCategoria} />
               </DivBoxProjeto>

               {openModal && (
                    <FullscreenModal onClick={handleModalClick}>
                         <CloseButton onClick={handleModalClick} aria-label="Fechar modal">&times;</CloseButton>
                         <ModalContent onClick={(e) => e.stopPropagation()}>
                              <MediaArea>
                                   {video ? (
                                        <video controls src={video}></video>
                                   ) : (
                                        <img src={img} alt={titulo || nomeCategoria} />
                                   )}
                              </MediaArea>
                              <DescriptionArea>
                                   <p style={{ whiteSpace: 'pre-line', margin: 0 }}>
                                        {descricao}
                                   </p>
                                   {link && (
                                        <ProjectLinkButton
                                             href={link}
                                             target="_blank"
                                             rel="noopener noreferrer"
                                        >
                                             {t("Projetos.acessarProjeto")}
                                        </ProjectLinkButton>
                                   )}
                                   {tecnologias && Array.isArray(tecnologias) && (
                                        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: '12px' }}>
                                             {tecnologias.map((icon, index) => (
                                                  <span key={index}>{icon}</span>
                                             ))}
                                        </div>
                                   )}
                              </DescriptionArea>
                         </ModalContent>
                    </FullscreenModal>
               )}
          </>
     );
};

export default BoxProjetos;
