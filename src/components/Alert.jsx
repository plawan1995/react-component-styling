/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react"

export function Alert(props) {
    return(
    
        <>
           <div
            css ={css`
                  width: 650px;
                  height: 76px;
                  display: flex;
                  flex-direction: row;
                  justify-content: center;
                  align-items: center;
                  background-color: ${props.color};
                  border-radius: 4px;  
                `}
            >
                <div
                css = {css`
                    display: flex;
                    width: 100%;
                    height: 100%;
                    border: none;
                    align-items: center;
                    `} 
                >
                <div>
                    <img src = {props.image}
                        css = {css`
                            padding: 20px 26px;
                        `}></img>
                </div>
                    <p
                    css ={css`
                        padding: 22px 46px 21px 0px; 
                        color: #444444;
                        font-weight: 700;
                        font-size: 20px;
                        `}
                    >{props.text}</p>
                </div>
            </div>
            
        </>
    )
}
