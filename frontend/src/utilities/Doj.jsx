import React from 'react'

import { Calendar } from "@/components/ui/calendar"
import { Field, FieldLabel } from "@/components/ui/field"
import {
  InputGroup,
  InputGroupAddon,
  InputGroupButton,
  InputGroupInput,
} from "@/components/ui/input-group"
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover"
import { CalendarIcon } from "lucide-react"
import { Label } from '@/components/ui/label'


// -------------------- Utils --------------------
function formatDate(date) {
    if (!date) return ""
    return date.toLocaleDateString("en-US", {
      day: "2-digit",
      month: "long",
      year: "numeric",
    })
  }
  
  function isValidDate(date) {
    return date instanceof Date && !isNaN(date)
  }

const Doj = ({ empInfo, setEmpInfo }) => {
    const date = empInfo.doj ? new Date(empInfo.doj) : undefined
  const [month, setMonth] = React.useState(new Date())
  const [open, setOpen] = React.useState(false)

 
  const value = formatDate(date)
  return (
   <>
     <Label htmlFor="dob">Date of joining</Label>
              <Field className="w-full">
                
                  <InputGroup>
                    <InputGroupInput
                      value={value}
                      readOnly
                      placeholder="mm/dd/yy"
                      onKeyDown={(e) => {
                        if (e.key === "ArrowDown") {
                          e.preventDefault()
                          setOpen(true)
                        }
                      }}
                    />
                    <InputGroupAddon align="inline-end">
                      <Popover open={open} onOpenChange={setOpen}>
                        <PopoverTrigger asChild>
                          <InputGroupButton
                            variant="ghost"
                            size="icon-xs"
                            aria-label="Select date"
                          >
                            <CalendarIcon />
                          </InputGroupButton>
                        </PopoverTrigger>
                        <PopoverContent
                          className="w-auto p-0"
                          align="end"
                          sideOffset={10}
                          
                        >
                          <Calendar
                            mode="single"
                            selected={date}
                            month={month}
                            onMonthChange={setMonth}
                            onSelect={(d) => {
                                if (isValidDate(d)) {
                                  setEmpInfo((prev) => ({
                                    ...prev,
                                    doj:d.toISOString().split("T")[0], // or d if you want Date object
                                  }))
                                  setMonth(d)
                                  setOpen(false)
                                }
                              }}
                            disabled={(d) => d > new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </InputGroupAddon>
                  </InputGroup>
                </Field>
   </>
  )
}

export default Doj