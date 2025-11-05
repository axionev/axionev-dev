import React from "react";

const Comments = ({ hasComments, multipleComments }) => {
    return (
        <>
            {hasComments && <h2>This is one comment</h2>}
            {multipleComments === true ?
            <div>
                <p>This is first comment</p>
                <p>This is second comment</p>
                <p>This is third comment</p>
            </div>
            : 
            <p>No multipleComments</p>}
        </>
    )
}

export default Comments