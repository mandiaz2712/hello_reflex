import {Fragment,useCallback,useContext,useEffect} from "react"
import {Box as RadixThemesBox,Button as RadixThemesButton,Flex as RadixThemesFlex,Text as RadixThemesText,TextField as RadixThemesTextField} from "@radix-ui/themes"
import {EventLoopContext,StateContexts} from "$/utils/context"
import {ReflexEvent} from "$/utils/state"
import {jsx} from "@emotion/react"




function Box_9cf63bbd7c09059623e18874887828d6 () {
  const reflex___state____state__hello_reflex___state____state = useContext(StateContexts.reflex___state____state__hello_reflex___state____state)



  return (
    jsx(RadixThemesBox,{},Array.prototype.map.call(reflex___state____state__hello_reflex___state____state.chat_history_rx_state_ ?? [],((messages_rx_state_,index_a4da178df9c96b61e531b6511cd69169)=>(jsx(RadixThemesBox,{css:({ ["marginTop"] : "1em", ["marginBottom"] : "1em", ["width"] : "100%" }),key:index_a4da178df9c96b61e531b6511cd69169},jsx(RadixThemesBox,{css:({ ["textAlign"] : "right" })},jsx(RadixThemesText,{as:"p",css:({ ["padding"] : "1em", ["borderRadius"] : "5px", ["marginTop"] : "0.5em", ["marginBottom"] : "0.5em", ["boxShadow"] : "rgba(0, 0, 0, 0.15) 0px 2px 8px", ["maxWidth"] : "30em", ["display"] : "inline-block", ["marginLeft"] : "20%", ["backgroundColor"] : "var(--gray-4)" })},messages_rx_state_?.at?.(0))),jsx(RadixThemesBox,{css:({ ["textAlign"] : "left" })},jsx(RadixThemesText,{as:"p",css:({ ["padding"] : "1em", ["borderRadius"] : "5px", ["marginTop"] : "0.5em", ["marginBottom"] : "0.5em", ["boxShadow"] : "rgba(0, 0, 0, 0.15) 0px 2px 8px", ["maxWidth"] : "30em", ["display"] : "inline-block", ["marginRight"] : "20%", ["backgroundColor"] : "var(--accent-8)" })},messages_rx_state_?.at?.(1))))))))
  )
}


function Textfield__root_49d8b7c05cfbe88a7e83ffb0cf5cd901 () {
  const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_change_8efd9478a23969b85d5704582c44ff1f = useCallback(((_e) => (addEvents([(ReflexEvent("reflex___state____state.hello_reflex___state____state.set_question", ({ ["value"] : _e?.["target"]?.["value"] }), ({  })))], [_e], ({  })))), [addEvents, ReflexEvent])

  return (
    jsx(RadixThemesTextField.Root,{css:({ ["borderWidth"] : "1px", ["padding"] : "0.5em", ["boxShadow"] : "rgba(0, 0, 0, 0.15) 0px 2px 8px", ["width"] : "350px" }),onChange:on_change_8efd9478a23969b85d5704582c44ff1f,placeholder:"Ask a question"},)
  )
}


function Button_49c988f5b2d4788a0d02c0ae45ad0da3 () {
  const [addEvents, connectErrors] = useContext(EventLoopContext);

const on_click_f3506120f719c7e1fb529dce44bf599d = useCallback(((_e) => (addEvents([(ReflexEvent("reflex___state____state.hello_reflex___state____state.answer", ({  }), ({  })))], [_e], ({  })))), [addEvents, ReflexEvent])

  return (
    jsx(RadixThemesButton,{css:({ ["backgroundColor"] : "var(--accent-10)", ["boxShadow"] : "rgba(0, 0, 0, 0.15) 0px 2px 8px" }),onClick:on_click_f3506120f719c7e1fb529dce44bf599d},"Ask")
  )
}


export default function Component() {





  return (
    jsx(Fragment,{},jsx(RadixThemesFlex,{css:({ ["display"] : "flex", ["alignItems"] : "center", ["justifyContent"] : "center" })},jsx(RadixThemesFlex,{align:"center",className:"rx-Stack",direction:"column",gap:"3"},jsx(Box_9cf63bbd7c09059623e18874887828d6,{},),jsx(RadixThemesFlex,{align:"start",className:"rx-Stack",direction:"row",gap:"3"},jsx(Textfield__root_49d8b7c05cfbe88a7e83ffb0cf5cd901,{},),jsx(Button_49c988f5b2d4788a0d02c0ae45ad0da3,{},)))),jsx("title",{},"HelloReflex | Index"),jsx("meta",{content:"favicon.ico",property:"og:image"},))
  )
}