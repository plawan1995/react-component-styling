/** @jsxImportSource @emotion/react */
import { css } from "@emotion/react"

export function Button(props) {
    return (
    <>
    <div
    css = {css`
        width: 400px;
        height: 50px;
        background-color: ${props.text};
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        `}
    >
        <p>
            {props.text}
        </p>
        <button
        css = {css`
            width: 172px;
            height: 50px;
            border: none;
            border-radius: 4px;
            background-color: ${props.color};
            `}
        > Large
        </button>
    </div>
    </>
    )
}
