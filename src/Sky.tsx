import { SceneSet1 } from './scenes1'
import { SceneSet2 } from './scenes2'
import { SceneSet3 } from './scenes3'
import { SceneSet4 } from './scenes4'
import { SceneSet5 } from './scenes5'

export function JourneyScene({ index, id }: { index: number; id: string }) {
  if (index < 20) return <SceneSet1 index={index} id={id} />
  if (index < 40) return <SceneSet2 index={index} id={id} />
  if (index < 60) return <SceneSet3 index={index} id={id} />
  if (index < 80) return <SceneSet4 index={index} id={id} />
  return <SceneSet5 index={index} id={id} />
}
