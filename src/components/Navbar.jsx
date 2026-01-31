import React from 'react'

const Navbar = () => {
    return (
        <div className='bg-gray-900 text-white flex flex-row items-center justify-between text-xl p-4'>
            <img src="" alt="" />
            <h1>iForget - ToDo App</h1>
            <ul className='flex px-4 gap-4'>
                <li><a href="">Home</a></li>
                <li><a href="">About</a></li>
            </ul>
        </div>
    )
}

export default Navbar
