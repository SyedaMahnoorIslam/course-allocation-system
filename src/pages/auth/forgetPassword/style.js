// import styled from "styled-components";

// export const Container = styled.div`
//   display: flex;
//   align-items: center;
//   justify-content: center;
//   height: 100vh;
//   background: var(--color-bg);
// `;

// export const Card = styled.div`
//   background: var(--color-section);
//   padding: 40px;
//   border-radius: 12px;
//   box-shadow: 0 8px 24px rgba(0,0,0,0.08);
//   width: 100%;
//   max-width: 400px;
//   border: 1px solid var(--color-border);
// `;

// export const Title = styled.h2`
//   font-family: var(--font-primary);
//   font-size: 24px;
//   text-align: center;
//   margin-bottom: 10px;
//   color: var(--color-primary);
// `;

// export const Subtitle = styled.p`
//   text-align: center;
//   color: var(--color-text-secondary);
//   margin-bottom: 30px;
// `;

// export const Input = styled.input`
//   width: 100%;
//   padding: 12px;
//   margin-bottom: 8px;
//   border-radius: 8px;
//   border: 1px solid var(--color-border);
//   font-size: 14px;
//   font-family: var(--font-secondary);
//   background: #fff;
//   color: var(--color-text-primary);

//   &:focus {
//     outline: none;
//     border-color: var(--color-primary);
//     box-shadow: 0 0 0 3px rgba(30,58,138,0.2);
//   }
// `;

// export const Button = styled.button`
//   width: 100%;
//   padding: 12px;
//   background: var(--color-primary);
//   color: #fff;
//   font-size: 16px;
//   font-weight: 600;
//   border: none;
//   border-radius: 8px;
//   cursor: pointer;
//   margin-top: 12px;
//   transition: background 0.2s ease, transform 0.1s ease;

//   &:hover {
//     background: var(--color-primary-light);
//     transform: translateY(-2px);
//   }
// `;

// export const FooterText = styled.p`
//   margin-top: 20px;
//   font-size: 14px;
//   color: var(--color-text-secondary);
//   text-align: center;

//   span {
//     color: var(--color-accent);
//     font-weight: 600;
//     cursor: pointer;
//   }
// `;

// export const ErrorMsg = styled.p`
//   font-size: 13px;
//   color: var(--color-alert);
//   margin: -4px 0 10px 4px;
// `;

// import styled from "styled-components";

// export const Container = styled.div`
//   position: relative;
//   width: 100%;
//   height: 100vh;
//   overflow: hidden;
//   display: flex;
//   align-items: center;
//   justify-content: center;
// `;

// /* 🎥 Background Video */
// export const BackgroundVideo = styled.video`
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   object-fit: cover;
//   filter: blur(6px) brightness(0.7); 
//   z-index: 0;
// `;

// export const Overlay = styled.div`
//   position: absolute;
//   top: 0;
//   left: 0;
//   width: 100%;
//   height: 100%;
//   background: rgba(83, 199, 190, 0.15);
//   z-index: 1;
// `;

// export const Card = styled.div`
//   position: relative;
//   z-index: 2;
//   background: rgba(255, 255, 255, 0.85);
//   backdrop-filter: blur(10px);
//   padding: 40px;
//   border-radius: 12px;
//   box-shadow: 0 8px 24px rgba(0, 0, 0, 0.15);
//   width: 100%;
//   max-width: 400px;
//   border: 1px solid var(--color-border);
// `;

// export const Title = styled.h2`
//   font-family: var(--font-primary);
//   font-size: 26px;
//   text-align: center;
//   margin-bottom: 10px;
//   color: var(--color-primary);
// `;

// export const Subtitle = styled.p`
//   text-align: center;
//   color: var(--color-text-secondary);
//   margin-bottom: 30px;
// `;

// export const Input = styled.input`
//   width: 100%;
//   padding: 12px;
//   margin-bottom: 8px;
//   border-radius: 8px;
//   border: 1px solid var(--color-border);
//   font-size: 14px;
//   font-family: var(--font-secondary);
//   background: #fff;
//   color: var(--color-text-primary);

//   &:focus {
//     outline: none;
//     border-color: var(--color-primary);
//     box-shadow: 0 0 0 3px rgba(83, 199, 190, 0.2);
//   }
// `;

// export const Button = styled.button`
//   width: 100%;
//   padding: 12px;
//   background: var(--color-primary);
//   color: #fff;
//   font-size: 16px;
//   font-weight: 600;
//   border: none;
//   border-radius: 8px;
//   cursor: pointer;
//   margin-top: 12px;
//   transition: background 0.2s ease, transform 0.1s ease;

//   &:hover {
//     background: var(--color-primary-light);
//     transform: translateY(-2px);
//   }
// `;

// export const FooterText = styled.p`
//   margin-top: 20px;
//   font-size: 14px;
//   color: var(--color-text-secondary);
//   text-align: center;

//   span {
//     color: var(--color-primary);
//     font-weight: 600;
//     cursor: pointer;
//   }
// `;

// export const ErrorMsg = styled.p`
//   font-size: 13px;
//   color: var(--color-alert);
//   margin: -4px 0 10px 4px;
// `;
import styled from "styled-components";

export const Container = styled.div`
  position: relative;
  height: 100vh;
  width: 100%;
  overflow: hidden;
  display: flex;
  align-items: center;
  justify-content: center;
`;

export const VideoBg = styled.video`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  z-index: 0;
  filter: blur(4px) brightness(0.7);
`;

export const Overlay = styled.div`
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  backdrop-filter: blur(6px);
  background: rgba(0, 0, 0, 0.2);
  z-index: 1;
`;

export const Card = styled.div`
  position: relative;
  z-index: 2;
  width: 100%;
  max-width: 420px;
  padding: 40px 35px;
  border-radius: 20px;
  background: rgba(255, 255, 255, 0.15);
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(15px);
  border: 1px solid rgba(255, 255, 255, 0.3);
  text-align: center;
`;

export const Title = styled.h2`
  font-family: "Poppins", sans-serif;
  color: #ffffff;
  font-size: 26px;
  margin-bottom: 8px;
`;

export const Subtitle = styled.p`
  color: rgba(255, 255, 255, 0.8);
  margin-bottom: 25px;
  font-size: 15px;
`;

export const Input = styled.input`
  width: 95%;
  padding: 12px ;
  margin-bottom: 14px;
  border: none;
  border-radius: 10px;
  background: rgba(255, 255, 255, 0.25);
  color: #fff;
  font-size: 15px;
  font-family: "Poppins", sans-serif;
  outline: none;
  backdrop-filter: blur(4px);
  transition: all 0.2s ease;

  &::placeholder {
    color: rgba(255, 255, 255, 0.7);
  }

  &:focus {
    background: rgba(255, 255, 255, 0.4);
    border: 1px solid var(--color-primary);
  }
`;

export const Button = styled.button`
  width: 100%;
  padding: 12px;
  background: var(--color-primary);
  color: #fff;
  font-size: 16px;
  font-weight: 600;
  border: none;
  border-radius: 10px;
  cursor: pointer;
  transition: 0.3s ease;
  /* box-shadow: 0 4px 15px var(--color-primary); */

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 6px 20px var(--color-primary);
  }
`;

export const FooterText = styled.p`
  margin-top: 18px;
  font-size: 14px;
  color: rgba(255, 255, 255, 0.75);

  span {
    color: var(--color-primary);
    font-weight: 600;
    cursor: pointer;
    transition: 0.2s;
  }

  span:hover {
    color: #ffffff;
  }
`;

export const ErrorMsg = styled.p`
  font-size: 13px;
  color: #ffaaaa;
  text-align: left;
  margin-bottom: 10px;
  margin-top: -8px;
`;
