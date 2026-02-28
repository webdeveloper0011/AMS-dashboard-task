import React from 'react';

// load svg text for inline rendering
import frontBodySvg from '../../../../public/images/front-body.svg?raw';
import backBodySvg from '../../../../public/images/back-body.svg?raw';

const BodyMap = React.memo(({ isFront, selectedMuscles, toggleMuscle }) => {
    const svgContainerRef = React.useRef(null);

    React.useEffect(() => {
        if (svgContainerRef.current) {
            const paths = svgContainerRef.current.querySelectorAll('path');
            paths.forEach((p) => {
                p.style.cursor = 'pointer';
                const id = p.id || p.getAttribute('data-name');

                // apply existing selection state
                if (id && selectedMuscles.has(id)) {
                    p.classList.add('selected-muscle');
                } else {
                    p.classList.remove('selected-muscle');
                }

                const handler = (e) => {
                    e.preventDefault();
                    if (id) toggleMuscle(id);
                };

                const oldHandler = p._clickHandler;
                if (oldHandler) {
                    p.removeEventListener('click', oldHandler);
                }

                p.addEventListener('click', handler);
                p._clickHandler = handler;
            });

            return () => {
                paths.forEach((p) => {
                    if (p._clickHandler) {
                        p.removeEventListener('click', p._clickHandler);
                        delete p._clickHandler;
                    }
                });
            };
        }
    }, [isFront, selectedMuscles, toggleMuscle]);

    return (
        <div
            ref={svgContainerRef}
            className='man-body'
            dangerouslySetInnerHTML={{ __html: isFront ? frontBodySvg : backBodySvg }}
        />
    );
});

export default BodyMap;
