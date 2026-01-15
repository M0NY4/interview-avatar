import React, { useEffect, useRef } from 'react';
import { useGLTF, useAnimations } from '@react-three/drei';
import * as THREE from 'three';

export function Avatar({ animation, onAnimationEnd }) {
  const group = useRef();
  // Using a try-catch pattern or error boundary logic is handled by Suspense in parent,
  // but if the file is invalid/empty, useGLTF might throw.
  // We assume the file is correct as per instructions.
  const { scene, animations } = useGLTF('/interviewer_animated.glb');
  const { actions } = useAnimations(animations, group);

  useEffect(() => {
    // If no animations found, do nothing
    if (!actions) return;

    // Fade out all currently playing actions
    Object.values(actions).forEach(act => {
      if (act && act.isRunning() && act !== actions[animation]) {
        act.fadeOut(0.5);
      }
    });

    if (actions[animation]) {
      const action = actions[animation];

      // Configure loop behavior
      if (animation === 'welcome' || animation === 'clap') {
        action.setLoop(THREE.LoopOnce, 1);
        action.clampWhenFinished = true;
      } else {
        action.setLoop(THREE.LoopRepeat, Infinity);
      }

      // Reset and play
      // We use fadeIn to smooth transitions
      action.reset().fadeIn(0.5).play();

      const mixer = action.getMixer();

      const onFinished = (e) => {
        // e.action is the action that finished
        if (e.action === action) {
          if (onAnimationEnd) onAnimationEnd();
        }
      };

      mixer.addEventListener('finished', onFinished);

      return () => {
        mixer.removeEventListener('finished', onFinished);
        // We don't stop immediately here because we want the fadeOut in the next effect run to handle it,
        // or if unmounting.
      };
    } else {
        console.warn(`Animation "${animation}" not found in GLB.`);
    }
  }, [animation, actions, onAnimationEnd]);

  return <primitive ref={group} object={scene} dispose={null} position={[0, -1, 0]} />;
}

// Preload to avoid loading delay
useGLTF.preload('/interviewer_animated.glb');
