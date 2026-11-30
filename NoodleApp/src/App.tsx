import { FontNoodleSVG } from './FontNoodle/FontNoodle.tsx'
import "./App.css"
import { mainFile, undoManager } from "./DataStorage.ts"
import { observer } from "mobx-react-lite"
import { Button, BaseIcon, NotificationIndicator, IconButton, Slider, FormInput, InputNumeric, FormInputDropdown, ColorPicker, ColorSwatchPicker, Accordion } from "@sasakiassociates/powder-ds-components"
import { AccordionStandard, Body, Panel, Title } from '@strategies/ui'
import { PiGearBold, PiPaletteBold, PiPlusBold, PiSlidersHorizontalBold, PiTextAaBold } from "react-icons/pi"
import { colorPalettes } from './FontNoodle/Storage.tsx'
import { SwatchPicker } from './SwatchPicker.tsx'
import chroma from "chroma-js"
import { SvgDownloadable } from './SVGExport.tsx'


function NoodleTheFonts() {
  const now = new Date();
  const settings = mainFile.activeSettings
  const { words, bgColor, seed, bgContrast, letterContrast, colorPalette, padding } = settings
  return (<>
    <div className="TopBar">
      <div className="Row">
        <FontNoodleSVG words={["FontNoodle"]} seed={now.getHours()} colorPalette={colorPalettes[0][1]} height={35} bgColor={"#050038"} padding={8} seedArray={[[0, 0, 0, 0, 0, 0, 0, 0, 0, 0]]} />

        <div
          className="indicator-anchor"
        >
          <BaseIcon name="Shapes" weight="bold" size="lg" variant="default" />
          <NotificationIndicator count={mainFile.settings.length}
            variant="alert"
            size="default"
            expandOnHover={true}
            iconName="Bell"
            position="top-right" />
        </div>

        {mainFile.settings.map((v, i) => <>
          <Button variant={mainFile.activeIndex === i ? "primary" : "secondary"} onPress={() => mainFile.setActiveIndex(i)}>{v.tabName}</Button></>)}
        <Button leftIcon={<PiPlusBold />} onPress={() => mainFile.addNewBlankSettings()} semantics="discovery">New Noodle</Button>
      </div>
    </div>
    <div className="Container">
      <section className="SideBar">
        <IconButton name="Info" aria-label="Info" />
        <IconButton name="Gear" aria-label="Settings" />
        <div className="indicator-anchor">
          <IconButton name="FloppyDisk" aria-label="Save" onClick={() => settings.save("FontNoodle")} />
          {!settings.isSaved && (
            <NotificationIndicator count={1} variant="alert" size="default" position="top-right" expandOnHover={true} />
          )}
        </div>
        <IconButton name="FolderOpen" aria-label="Load" onClick={() => mainFile.load("FontNoodle")} />
        <IconButton name="ArrowUUpLeft" aria-label="Undo" onClick={() => undoManager.undo()} />
        <div className="BottomButtonInSideBar">
          <IconButton name="ArrowUUpRight" aria-label="Redo" onClick={() => undoManager.redo()} />
        </div>
        <IconButton name="User" aria-label="Account" />
      </section>
      <Panel className="Preview" icon={<PiTextAaBold />}>
        <Title>
          <div className="Row">
            <p className="HeaderText">Preview</p>
            <IconButton name="FileSvg" aria-label="Download SVG" onClick={() => settings.savePreview("svg")} />
            <IconButton name="FilePng" aria-label="Download PNG" onClick={() => settings.savePreview("png")} />
          </div>
        </Title>
        <Body>
          {/* {settings.seedArray.join(", ")} */}
          <SvgDownloadable fileName={`${settings.tabName}Noodle`} pngScale={5} emitter={settings.events}><FontNoodleSVG
            words={words}
            colorPalette={colorPalette[1]}
            seed={seed}
            bgColor={bgColor}
            padding={padding}
            bgContrast={bgContrast}
            letterContrast={letterContrast}
            height={settings.height}
            gap={settings.gap}
            lineSpacing={settings.lineSpacing}
            seedArray={settings.seedArray}
          /></SvgDownloadable></Body>
      </Panel>
      <section className="PanelColumn">
        <Panel icon={<PiGearBold />} isIconAIconButton={true}>
          <Title>Noodle</Title>
          <Body>
            <section className="controls">
              <FormInput label="Preset Name" defaultValue={settings.tabName} onChange={v => settings.setTabName(v)} />
              <Button leftIcon={<BaseIcon name="Trash" weight="bold" variant="inverse" />} semantics="alert" isDisabled={mainFile.settings.length === 1} onPress={() => { mainFile.settings[mainFile.activeIndex].remove(); mainFile.settings.map((_, i) => { mainFile.setActiveIndex(i); mainFile.settings[mainFile.activeIndex].save("FontNoodle") }); mainFile.setActiveIndex(0) }}>Delete Noodle</Button>
            </section>
          </Body>
        </Panel>
        <Panel icon={<PiTextAaBold />} isIconAIconButton={true}>
          <Title>Text</Title>
          <Body>
            <section className="controls">
              <section className="Row">
                <InputNumeric
                  label="Number of Lines"
                  value={settings.lines}
                  onChange={v => settings.setLines(v)}
                  minValue={1}
                  showStepper={true}
                />
              </section>
              {words.map((e, i) =>
                <FormInput
                  key={i}
                  type="text"
                  onChange={v => settings.setWord(i, v)}
                  defaultValue={e}
                  label={i === 0 ? "Preview Text" : ""}
                  supportingTitle={`Line ${i + 1}`}
                />
              )}
            </section>
          </Body>
        </Panel>
        <Panel icon={<PiPaletteBold />} isIconAIconButton={true}>
          <Title>Colors</Title>
          <Body>
            <section className="controls">
              <div className="Row">
                <SwatchPicker color={settings.bgColor} setColor={(v) => settings.setBgColor(v)} />
                <ColorPicker defaultValue={settings.bgColor} onChange={(v) => settings.setBgColor(v)} />
                <FormInput name="Background Color" onChange={v => settings.setBgColor(v)} defaultValue={bgColor} label="Background Color" />
                <Button onPress={() => settings.setBgColor(chroma.random().hex())}>Random</Button>
              </div>
              <section className="Row">
                <FormInput onChange={v => settings.setSeed(v)} defaultValue={seed} label="Seed" />
                <Button onPress={() => settings.setSeed(Math.floor(Math.random() * 1000000))}>Randomise Seed</Button>
              </section>
              <div className="Row" style={{ maxWidth: "300px", flexWrap: "wrap" }}>
                <BaseIcon name="Lightbulb" size="sm" />
                <div className="TextDiv"><p className="figtree-fonting">Click on a letter to change only its colors.</p>
                  <p className="figtree-fonting">Shift+click to undo.</p></div>
              </div>
              <FormInputDropdown
                label="Palette"
                items={colorPalettes.map(([name]) => ({ id: name, label: name }))}
                selectedKey={colorPalette[0]}
                onSelectionChange={(key) => {
                  const palette = colorPalettes.find(([name]) => name === key)
                  if (palette) settings.setColorPalette([String(key), palette[1]])
                }}
                showClear={false}
              />
              <Accordion
                title="Complex Settings"
                body={
                    <div className="controls" style={{ gap: "0px" }}>
                      <div>
                        <p>Background Contrast Ratio</p>
                        <Slider min={1} max={4.5} step={0.01} onChange={v => settings.setBgContrast(v)} value={bgContrast} />
                      </div>
                      <div>
                        <p>Available Colors:</p>
                        <ColorSwatchPicker
                          className='colorSwatchPicker'
                          ariaLabel="Available colors"
                          columns={4}
                          size="sm"
                          options={colorPalette[1].map((color, i) => ({
                            value: `${i}-${color}`,
                            color,
                            ariaLabel: color,
                            isDisabled: chroma.contrast(bgColor, color) <= bgContrast,
                          }))}
                        />
                      </div>
                      <div>
                        <p>Letter Contrast Ratio</p>
                        <Slider min={1} max={4.5} step={0.01} onChange={v => settings.setLetterContrast(v)} value={letterContrast} />
                      </div></div>
                }
              />
            </section>
          </Body>
        </Panel>
        <Panel icon={<PiSlidersHorizontalBold />} isIconAIconButton={true}>
          <Title>Formatting</Title>
          <Body>
            <section className="controls">
              <div>
                <p className="figtree-fonting">Height (px)</p>
                <Slider value={settings.height} min={10} max={200} step={1} onChange={v => settings.setHeight(v)} />
              </div>
              <div>
                <p className="figtree-fonting">Letter Spacing (%)</p>
                <Slider min={0.01} max={1} step={0.001} onChange={v => settings.setGap(v)} value={settings.gap} />
              </div>
              <div>
                <p className="figtree-fonting">Line Spacing (px)</p>
                <Slider min={1} max={50} step={0.1} onChange={v => settings.setLineSpacing(v)} value={settings.lineSpacing} />
              </div>
            </section>
          </Body>
        </Panel>
      </section>
    </div>
  </>)
}

export default observer(NoodleTheFonts)