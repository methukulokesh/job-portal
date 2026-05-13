import React from 'react';

const Footer = () => {
    return (
        <footer className="border-t border-t-gray-200 pt-8 pb-2">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-4 md:mb-0">
                        <h2 className="text-2xl font-bold">Job Hunt</h2>

                    </div>


                </div>
                <div className='text-center mb-0'>
                    <p className="text-sm">© 2025 JobHunt. Made with Love ❤️.</p>
                </div>
            </div>
        </footer>
    );
}

export default Footer;