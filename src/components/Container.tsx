import React from 'react';

interface IContainer{
    children: React.ReactNode;
}


function Container({children}:IContainer) {



    return (
        <div className='container mx-auto px-10'>
            {children}
        </div>
    );
}

export default Container;